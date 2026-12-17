/* ==========================================================================
   ASTROCROS — MAIN APPLICATION CONTROLLER (js/main.js)
   Product Rendering, Filters, Search, Sort, Drop Timer, Accordion & Scroll UI
   ========================================================================== */

let activeCategory = 'all';
let activeSearchQuery = '';
let activeSortOrder = 'featured';

function getBadgeLabel(badge) {
  if (badge === 'limited') return `<span class="badge badge-gold">${t('badge_limited')}</span>`;
  if (badge === 'new') return `<span class="badge badge-emerald">${t('badge_new')}</span>`;
  if (badge === 'sale') return `<span class="badge badge-crimson">${t('badge_sale')}</span>`;
  return '';
}

function createProductCardHTML(product, lang) {
  const name = getLocalizedText(product.name, lang);
  const inWish = isInWishlist(product.id);

  return `
    <article class="product-card reveal visible" data-product-id="${product.id}">
      <div class="product-media">
        <div class="product-badges">
          ${getBadgeLabel(product.badge)}
        </div>
        <button
          type="button"
          class="wishlist-toggle ${inWish ? 'active' : ''}"
          onclick="handleWishlistClick(this, '${product.id}')"
          aria-label="Toggle wishlist"
        >
          ${inWish ? '♥' : '♡'}
        </button>
        <a href="product-detail.html?id=${product.id}" style="width:100%;height:100%;display:block;">
          <img src="${product.image}" alt="${name}" loading="lazy" />
        </a>
      </div>

      <div class="product-body">
        <div class="product-meta">
          <span>${product.brand}</span>
          <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
        </div>

        <h3 class="product-title">
          <a href="product-detail.html?id=${product.id}">${name}</a>
        </h3>

        <p style="font-size:var(--text-xs);color:var(--text-secondary);line-height:1.5;">
          ${getLocalizedText(product.tagline, lang)}
        </p>

        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">${formatPrice(product.price, lang)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice, lang)}</span>` : ''}
          </div>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            onclick="addToCart('${product.id}', ${product.sizes?.[2] || 42}, 1)"
          >
            ${t('btn_add_to_cart')}
          </button>
        </div>
      </div>
    </article>
  `;
}

function handleWishlistClick(btn, productId) {
  const added = toggleWishlist(productId);
  btn.classList.toggle('active', added);
  btn.textContent = added ? '♥' : '♡';

  // If currently on wishlist.html, re-render the wishlist grid
  const wishGrid = document.getElementById('wishlistGrid');
  if (wishGrid) {
    renderWishlistPage();
  }
}

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProductsGrid');
  if (!container || typeof ASTROCROS_PRODUCTS === 'undefined') return;

  const lang = getCurrentLang();
  const featured = ASTROCROS_PRODUCTS.slice(0, 4);
  container.innerHTML = featured.map((p) => createProductCardHTML(p, lang)).join('');
}

function getFilteredProducts() {
  if (typeof ASTROCROS_PRODUCTS === 'undefined') return [];

  const lang = getCurrentLang();
  const query = activeSearchQuery.trim().toLowerCase();

  let list = ASTROCROS_PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchQuery =
      !query ||
      getLocalizedText(p.name, lang).toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (activeSortOrder === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (activeSortOrder === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (activeSortOrder === 'rating') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderCatalogGrid() {
  const container = document.getElementById('catalogGrid');
  if (!container) return;

  const lang = getCurrentLang();
  const products = getFilteredProducts();

  if (products.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1 / -1;text-align:center;padding:4rem 1rem;color:var(--text-secondary);">
        <p style="font-size:var(--text-lg);font-weight:600;">${t('catalog_empty')}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = products.map((p) => createProductCardHTML(p, lang)).join('');
}

function renderWishlistPage() {
  const container = document.getElementById('wishlistGrid');
  if (!container || typeof ASTROCROS_PRODUCTS === 'undefined') return;

  const lang = getCurrentLang();
  const wishIds = getWishlist();
  const items = ASTROCROS_PRODUCTS.filter((p) => wishIds.includes(p.id));

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1 / -1;text-align:center;padding:4rem 1rem;">
        <p style="color:var(--text-secondary);margin-bottom:1.5rem;">${t('catalog_empty')}</p>
        <a href="products.html" class="btn btn-primary">${t('hero_cta_shop')}</a>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map((p) => createProductCardHTML(p, lang)).join('');
}

function initCatalogControls() {
  // Category chips
  document.querySelectorAll('[data-filter-category]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-filter-category]').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.getAttribute('data-filter-category') || 'all';
      renderCatalogGrid();
    });
  });

  // Search input
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeSearchQuery = e.target.value || '';
      renderCatalogGrid();
    });
  }

  // Sort select
  const sortSelect = document.getElementById('catalogSort');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSortOrder = e.target.value || 'featured';
      renderCatalogGrid();
    });
  }
}

function initDropCountdown() {
  const daysEl = document.getElementById('dropDays');
  const hoursEl = document.getElementById('dropHours');
  const minsEl = document.getElementById('dropMins');
  const secsEl = document.getElementById('dropSecs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Target: 4 days ahead from now for demo purposes
  const targetTime = Date.now() + 4 * 24 * 60 * 60 * 1000 + 7 * 60 * 60 * 1000;

  function tick() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

function initHeaderScrollAndMenu() {
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  const burger = document.querySelector('.burger-btn');
  const nav = document.querySelector('.nav-menu');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
}

function initAccordion() {
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const content = item?.querySelector('.accordion-content');
      if (!item || !content) return;

      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      content.style.maxHeight = isOpen ? '0px' : `${content.scrollHeight}px`;
    });
  });
}

function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach((el) => observer.observe(el));
}

function initApp() {
  initHeaderScrollAndMenu();
  initCatalogControls();
  initDropCountdown();
  initAccordion();
  initRevealObserver();

  renderFeaturedProducts();
  renderCatalogGrid();
  renderWishlistPage();

  window.addEventListener('astrocros:langchange', () => {
    renderFeaturedProducts();
    renderCatalogGrid();
    renderWishlistPage();
  });
}

document.addEventListener('DOMContentLoaded', initApp);
