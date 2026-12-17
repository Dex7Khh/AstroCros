/* ==========================================================================
   ASTROCROS — SNEAKER CATALOG & TRILINGUAL DATA (js/data.js)
   Languages supported: 'en' | 'ru' | 'uz'
   ========================================================================== */

const ASTROCROS_PRODUCTS = [
  {
    id: 'ac-001',
    sku: 'AC-OBSIDIAN-01',
    brand: 'AstroCros Lab',
    category: 'limited',
    price: 289,
    oldPrice: 340,
    rating: 4.9,
    reviewsCount: 148,
    badge: 'limited',
    inStock: true,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    soldOutSizes: [40],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'AstroCros Veloce "Obsidian Gold"',
      ru: 'AstroCros Veloce «Обсидиановое золото»',
      uz: 'AstroCros Veloce «Obsidian Oltin»'
    },
    tagline: {
      en: 'Carbon-plated street runner with matte gold accents',
      ru: 'Карбоновый городской раннер с матово-золотыми акцентами',
      uz: 'Mat oltin detallarga ega karbonli shahar krossovkasi'
    },
    description: {
      en: 'Engineered for high-tempo city movement and event stage presence. Breathable ripstop weave, dual-density foam midsole, and custom gold-anodized lace locks.',
      ru: 'Созданы для динамичного ритма мегаполиса и яркого образа. Дышащий рипстоп, амортизация двойной плотности и фирменные фиксаторы шнурков оттенка золота.',
      uz: 'Shahar tezligi va yorqin obraz uchun yaratilgan. Havo o‘tkazuvchi ripstop mato, ikki qatlamli amortizatsiya va oltin rangli maxsus qisqichlar.'
    },
    specs: {
      upper: { en: 'Ballistic Ripstop & Suede', ru: 'Баллистический рипстоп и замша', uz: 'Ballistik ripstop va zamsh' },
      sole: { en: 'AeroFoam + Carbon Plate', ru: 'AeroFoam + карбоновая пластина', uz: 'AeroFoam + karbon plastinka' },
      weight: { en: '275g (EU 42)', ru: '275 г (EU 42)', uz: '275 g (EU 42)' }
    }
  },
  {
    id: 'ac-002',
    sku: 'AC-AERO-02',
    brand: 'AstroCros Lab',
    category: 'running',
    price: 215,
    oldPrice: null,
    rating: 4.8,
    reviewsCount: 92,
    badge: 'new',
    inStock: true,
    sizes: [38, 39, 40, 41, 42, 43, 44, 45, 46],
    soldOutSizes: [],
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'AstroCros Pulse GT-9',
      ru: 'AstroCros Pulse GT-9',
      uz: 'AstroCros Pulse GT-9'
    },
    tagline: {
      en: 'Ultra-responsive daily trainer for long distances',
      ru: 'Сверхчувствительный беговой силуэт на каждый день',
      uz: 'Har kunlik uzoq masofalar uchun yuqori sezgirlikdagi model'
    },
    description: {
      en: 'Designed with an anatomical heel cage and high-rebound midsole that returns energy with every stride while keeping joints protected.',
      ru: 'Оснащены анатомическим фиксатором пятки и упругой подошвой, возвращающей энергию каждого шага и снижающей нагрузку на стопу.',
      uz: 'Har bir qadamda energiyani qaytaruvchi elastik taglik va anatomik tovon tayanchiga ega qulay model.'
    },
    specs: {
      upper: { en: '3D Engineered Mesh', ru: '3D инженерная сетка', uz: '3D muhandislik to‘ri' },
      sole: { en: 'PulseBounce EVA', ru: 'Подошва PulseBounce EVA', uz: 'PulseBounce EVA taglik' },
      weight: { en: '250g (EU 42)', ru: '250 г (EU 42)', uz: '250 g (EU 42)' }
    }
  },
  {
    id: 'ac-003',
    sku: 'AC-COURT-03',
    brand: 'Heritage Vault',
    category: 'lifestyle',
    price: 195,
    oldPrice: 230,
    rating: 4.7,
    reviewsCount: 214,
    badge: 'sale',
    inStock: true,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    soldOutSizes: [44],
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'Heritage Court Low "Burgundy Vault"',
      ru: 'Heritage Court Low «Бордовый архив»',
      uz: 'Heritage Court Low «Bordo Arxiv»'
    },
    tagline: {
      en: 'Retro court silhouette in premium full-grain leather',
      ru: 'Ретро-силуэт из премиальной зернистой кожи',
      uz: 'Yuqori sifatli tabiiy charmdan ishlangan retro model'
    },
    description: {
      en: 'Clean low-top lines inspired by classic 80s court footwear, paired with stitched cup-sole durability and rich burgundy panels.',
      ru: 'Лаконичный низкий силуэт в духе классики 80-х с прочной прошитой подошвой и глубокими бордовыми вставками.',
      uz: '80-yillar klassikasidan ilhomlangan past profilli, mustahkam tikilgan taglik va bordo rangli detallarga ega model.'
    },
    specs: {
      upper: { en: 'Full-Grain Leather', ru: 'Натуральная кожа full-grain', uz: 'Tabiiy full-grain charmi' },
      sole: { en: 'Stitched Gum Cup-Sole', ru: 'Прошитая резиновая подошва', uz: 'Tikilgan rezina taglik' },
      weight: { en: '340g (EU 42)', ru: '340 г (EU 42)', uz: '340 g (EU 42)' }
    }
  },
  {
    id: 'ac-004',
    sku: 'AC-STRATA-04',
    brand: 'AstroCros Lab',
    category: 'techwear',
    price: 265,
    oldPrice: null,
    rating: 4.9,
    reviewsCount: 76,
    badge: 'new',
    inStock: true,
    sizes: [40, 41, 42, 43, 44, 45],
    soldOutSizes: [],
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'AstroCros Strata Gore-Shield',
      ru: 'AstroCros Strata Gore-Shield',
      uz: 'AstroCros Strata Gore-Shield'
    },
    tagline: {
      en: 'All-weather techwear sneaker with quick-pull lacing',
      ru: 'Всепогодные технологичные кроссовки с быстрой шнуровкой',
      uz: 'Har qanday ob-havoga mos, tezkor bog‘ichli texnologik model'
    },
    description: {
      en: 'Water-repellent membrane, rugged trail-inspired lugs, and speed-lace system built for unpredictable weather and urban exploration.',
      ru: 'Влагозащитная мембрана, цепкий протектор и система быстрой затяжки для переменчивой погоды и городских маршрутов.',
      uz: 'Namlikdan himoyalovchi membrana, mustahkam protektor va tezkor bog‘lash tizimiga ega model.'
    },
    specs: {
      upper: { en: 'Waterproof Membrane + TPU', ru: 'Влагозащита + TPU каркас', uz: 'Suv o‘tkazmaydigan membrana + TPU' },
      sole: { en: 'GripX All-Terrain Rubber', ru: 'Цепкая резина GripX', uz: 'GripX mustahkam rezina taglik' },
      weight: { en: '325g (EU 42)', ru: '325 г (EU 42)', uz: '325 g (EU 42)' }
    }
  },
  {
    id: 'ac-005',
    sku: 'AC-SOLARIS-05',
    brand: 'Solstice Studio',
    category: 'limited',
    price: 310,
    oldPrice: null,
    rating: 5.0,
    reviewsCount: 64,
    badge: 'limited',
    inStock: true,
    sizes: [39, 40, 41, 42, 43, 44],
    soldOutSizes: [39, 44],
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'Solstice Horizon "Ivory Gold"',
      ru: 'Solstice Horizon «Слоновая кость и золото»',
      uz: 'Solstice Horizon «Fil suyagi va oltin»'
    },
    tagline: {
      en: 'Numbered capsule edition with gold metallic detailing',
      ru: 'Нумерованный капсульный релиз с золотыми деталями',
      uz: 'Oltin detallarga ega raqamlangan maxsus kolleksiya'
    },
    description: {
      en: 'Limited to 500 numbered pairs worldwide. Sculpted cushion pods, luxury micro-suede tongue, and presentation collector box.',
      ru: 'Выпущено всего 500 пронумерованных пар по всему миру. Объёмные амортизирующие капсулы, мягкий язычок и коллекционная коробка.',
      uz: 'Butun dunyo bo‘ylab atigi 500 juft raqamlangan nusxada chiqarilgan maxsus kolleksiya.'
    },
    specs: {
      upper: { en: 'Micro-Suede & Coated Mesh', ru: 'Микрозамша и плотная сетка', uz: 'Mikrozamsh va zich to‘r' },
      sole: { en: 'Dual-Pod Air Cushion', ru: 'Двойные воздушные подушки', uz: 'Qo‘sh havo yostiqchali taglik' },
      weight: { en: '295g (EU 42)', ru: '295 г (EU 42)', uz: '295 g (EU 42)' }
    }
  },
  {
    id: 'ac-006',
    sku: 'AC-ZENITH-06',
    brand: 'Heritage Vault',
    category: 'lifestyle',
    price: 179,
    oldPrice: 210,
    rating: 4.6,
    reviewsCount: 183,
    badge: 'sale',
    inStock: true,
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    soldOutSizes: [],
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80'
    ],
    name: {
      en: 'Heritage Zenith Runner "Slate"',
      ru: 'Heritage Zenith Runner «Сланец»',
      uz: 'Heritage Zenith Runner «Slanets»'
    },
    tagline: {
      en: 'Minimalist everyday sneaker in slate & charcoal tones',
      ru: 'Минималистичные кроссовки на каждый день в графитовых тонах',
      uz: 'Har kungi uslub uchun grafit rangli minimalist krossovka'
    },
    description: {
      en: 'Versatile everyday silhouette with breathable textile lining, orthotic-friendly insole, and understated slate color blocking.',
      ru: 'Универсальный силуэт на каждый день с дышащей подкладкой, мягкой стелькой и сдержанной графитовой палитрой.',
      uz: 'Havo o‘tkazuvchi astar, yumshoq ichki taglik va bosiq grafit rang uyg‘unligiga ega model.'
    },
    specs: {
      upper: { en: 'Suede & Breathable Nylon', ru: 'Замша и дышащий нейлон', uz: 'Zamsh va havo o‘tkazuvchi neylon' },
      sole: { en: 'LightWeight Phylon', ru: 'Лёгкая пена Phylon', uz: 'Yengil Phylon taglik' },
      weight: { en: '285g (EU 42)', ru: '285 г (EU 42)', uz: '285 g (EU 42)' }
    }
  }
];

function getLocalizedText(obj, lang = 'en') {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.ru || obj.uz || '';
}

function formatPrice(usdAmount, lang = 'en') {
  const num = Number(usdAmount) || 0;
  if (lang === 'ru') {
    const rub = Math.round(num * 92);
    return `${rub.toLocaleString('ru-RU')} ₽`;
  }
  if (lang === 'uz') {
    const uzs = Math.round(num * 12850);
    return `${uzs.toLocaleString('uz-UZ')} so'm`;
  }
  return `$${num.toLocaleString('en-US')}`;
}
