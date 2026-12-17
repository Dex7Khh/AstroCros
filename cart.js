/* ==========================================================================
   ASTROCROS — CART, WISHLIST, PROMO & TOAST MANAGER (js/cart.js)
   ========================================================================== */

const CART_STORAGE_KEY = 'astrocros_cart_v1';
const WISHLIST_STORAGE_KEY = 'astrocros_wishlist_v1';
const PROMO_STORAGE_KEY = 'astrocros_promo_v1';

let promoDiscountRate = 0;

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getCart() {
  return readStorageArray(CART_STORAGE_KEY);
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  window.dispatchEvent(new CustomEvent('astrocros:cartchange', { detail: { cart } }));
}

function getWishlist() {
  return readStorageArray(WISHLIST_STORAGE_KEY);
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
  updateBadges();
  window.dispatchEvent(new CustomEvent('astrocros:wishlistchange', { detail: { wishlist: list } }));
}

function toggleWishlist(productId) {
  const list = getWishlist();
  const idx = list.indexOf(productId);
  let added = false;

  if (idx > -1) {
    list.splice(idx, 1);
  } else {
    list.push(productId);
    added = true;
  }

  saveWishlist(list);
  showToast(added ? t('toast_added_wish') : t('toast_removed_wish'), added ? 'success' : 'info');
  return added;
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function addToCart(productId, size = 42, qty = 1) {
  const product = typeof ASTROCROS_PRODUCTS !== 'undefined'
    ? ASTROCROS_PRODUCTS.find((p) => p.id === productId)
    : null;

  if (!product) return;

  const cart = getCart();
  const chosenSize = Number(size) || product.sizes?.[0] || 42;
  const existing = cart.find((item) => item.id === product.id && item.size === chosenSize);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      size: chosenSize,
      qty: Math.max(1, qty)
    });
  }

  saveCart(cart);
  showToast(`${getLocalizedText(product.name, getCurrentLang())} (EU ${chosenSize}) — ${t('toast_added_cart')}`, 'success');
}

function updateCartQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
}

function removeCartItem(index) {
  const cart = getCart();
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCart(cart);
}

function clearCart() {
  promoDiscountRate = 0;
  localStorage.removeItem(PROMO_STORAGE_KEY);
  saveCart([]);
}

function applyPromoCode(code) {
  const clean = String(code || '').trim().toUpperCase();
  if (clean === 'ASTRO10' || clean === 'VIP2026') {
    promoDiscountRate = clean === 'VIP2026' ? 0.15 : 0.10;
    localStorage.setItem(PROMO_STORAGE_KEY, clean);
    renderCartDrawer();
    showToast(t('promo_applied'), 'success');
    return true;
  }
  showToast(t('promo_invalid'), 'error');
  return false;
}

function getCartTotals() {
  const cart = getCart();
  let subtotalUsd = 0;
  let itemCount = 0;

  cart.forEach((entry) => {
    const prod = typeof ASTROCROS_PRODUCTS !== 'undefined'
      ? ASTROCROS_PRODUCTS.find((p) => p.id === entry.id)
      : null;
    if (prod) {
      subtotalUsd += prod.price * entry.qty;
      itemCount += entry.qty;
    }
  });

  const savedPromo = localStorage.getItem(PROMO_STORAGE_KEY);
  if (savedPromo === 'ASTRO10') promoDiscountRate = 0.10;
  if (savedPromo === 'VIP2026') promoDiscountRate = 0.15;

  const discountUsd = subtotalUsd * promoDiscountRate;
  const totalUsd = Math.max(0, subtotalUsd - discountUsd);

  return { subtotalUsd, discountUsd, totalUsd, itemCount };
}

function updateBadges() {
  const { itemCount } = getCartTotals();
  const wishCount = getWishlist().length;

  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(itemCount);
  });

  document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
    el.textContent = String(wishCount);
  });
}

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icon = type === 'success' ? '✓' : type === 'error' ? '!' : '★';
  toast.innerHTML = `<span style="color:var(--color-gold);font-weight:900;">${icon}</span><span>${message}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  if (drawer && backdrop) {
    renderCartDrawer();
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  if (drawer && backdrop) {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function renderCartDrawer() {
  const bodyEl = document.getElementById('cartDrawerBody');
  const footerEl = document.getElementById('cartDrawerFooter');
  if (!bodyEl || !footerEl) return;

  const lang = getCurrentLang();
  const cart = getCart();
  const { subtotalUsd, discountUsd, totalUsd } = getCartTotals();

  if (cart.length === 0) {
    bodyEl.innerHTML = `<p style="color:var(--text-secondary);text-align:center;padding:3rem 1rem;">${t('cart_empty')}</p>`;
    footerEl.innerHTML = '';
    return;
  }

  bodyEl.innerHTML = cart.map((entry, idx) => {
    const prod = ASTROCROS_PRODUCTS.find((p) => p.id === entry.id);
    if (!prod) return '';
    return `
      <div class="cart-item">
        <img src="${prod.image}" alt="${getLocalizedText(prod.name, lang)}" loading="lazy" />
        <div>
          <div style="font-weight:700;font-size:var(--text-sm);">${getLocalizedText(prod.name, lang)}</div>
          <div style="font-size:var(--text-xs);color:var(--text-muted);">EU ${entry.size} • ${formatPrice(prod.price, lang)}</div>
          <div class="qty-control">
            <button type="button" class="qty-btn" onclick="updateCartQty(${idx}, -1)" aria-label="Decrease">−</button>
            <span style="font-size:var(--text-xs);font-weight:700;">${entry.qty}</span>
            <button type="button" class="qty-btn" onclick="updateCartQty(${idx}, 1)" aria-label="Increase">+</button>
          </div>
        </div>
        <button type="button" onclick="removeCartItem(${idx})" style="color:var(--text-muted);font-size:1.1rem;padding:4px;" aria-label="Remove">✕</button>
      </div>
    `;
  }).join('');

  footerEl.innerHTML = `
    <div style="display:flex;gap:8px;margin-bottom:12px;">
      <input type="text" id="drawerPromoInput" class="form-input" style="padding:0.6rem 0.85rem;font-size:var(--text-xs);" placeholder="${t('cart_promo_placeholder')}" />
      <button type="button" class="btn btn-secondary btn-sm" onclick="applyPromoCode(document.getElementById('drawerPromoInput').value)">${t('cart_apply')}</button>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:6px;">
      <span>${t('cart_subtotal')}</span>
      <span>${formatPrice(subtotalUsd, lang)}</span>
    </div>
    ${discountUsd > 0 ? `
      <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);color:var(--color-emerald);margin-bottom:6px;">
        <span>${t('cart_discount')}</span>
        <span>−${formatPrice(discountUsd, lang)}</span>
      </div>
    ` : ''}
    <div style="display:flex;justify-content:space-between;font-family:var(--font-display);font-size:var(--text-lg);font-weight:800;margin-bottom:14px;">
      <span>${t('cart_total')}</span>
      <span style="color:var(--color-gold);">${formatPrice(totalUsd, lang)}</span>
    </div>
    <a href="purchase.html" class="btn btn-primary btn-block">${t('cart_checkout')}</a>
  `;
}

function initCartModule() {
  updateBadges();
  renderCartDrawer();

  document.querySelectorAll('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', openCartDrawer);
  });

  const backdrop = document.getElementById('drawerBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeCartDrawer);
  }

  window.addEventListener('astrocros:langchange', () => {
    renderCartDrawer();
  });
}

document.addEventListener('DOMContentLoaded', initCartModule);
