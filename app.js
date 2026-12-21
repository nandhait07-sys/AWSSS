(() => {
  const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect fill="#F1F5F9" width="400" height="300"/><text fill="#94A3B8" font-family="sans-serif" font-size="18" font-weight="600" x="50%" y="50%" text-anchor="middle" dy=".3em">BiteCart Image</text></svg>`
  );

  // ==================== DATA ====================
  const CATEGORIES = {
    food: [
      { id: 'Biryani', label: 'Biryani', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=240&q=80' },
      { id: 'Pizza', label: 'Pizza', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=240&q=80' },
      { id: 'Burger', label: 'Burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=240&q=80' },
      { id: 'South Indian', label: 'South Indian', img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=240&q=80' },
      { id: 'Chinese', label: 'Chinese', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=240&q=80' },
      { id: 'Desserts', label: 'Desserts', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=240&q=80' },
      { id: 'Beverages', label: 'Beverages', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=80' }
    ],
    shop: [
      { id: 'Mobiles', label: 'Mobiles', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=240&q=80' },
      { id: 'Electronics', label: 'Electronics', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=240&q=80' },
      { id: 'Fashion', label: 'Fashion', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=240&q=80' },
      { id: 'Home Appliances', label: 'Home Appliances', img: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=240&q=80' },
      { id: 'Beauty', label: 'Beauty', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=240&q=80' },
      { id: 'Grocery', label: 'Grocery', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=240&q=80' },
      { id: 'Accessories', label: 'Accessories', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=240&q=80' }
    ]
  };

  const RESTAURANTS = [
    { id: 'r1', name: 'Spice Route Kitchen', cuisine: 'Biryani • North Indian', rating: 4.7, time: '25-30 min', priceForTwo: 500, offer: '₹125 OFF above ₹299', img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80' },
    { id: 'r2', name: 'Madras Filter House', cuisine: 'South Indian • Tiffin', rating: 4.8, time: '18-22 min', priceForTwo: 300, offer: '20% OFF + Free Coffee', img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80' },
    { id: 'r3', name: 'Crust & Hearth', cuisine: 'Wood-Fired Pizza • Italian', rating: 4.6, time: '25-35 min', priceForTwo: 650, offer: 'Buy 1 Get 1 Medium', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80' },
    { id: 'r4', name: 'Wok Express', cuisine: 'Indo-Chinese • Bowls', rating: 4.4, time: '20-25 min', priceForTwo: 450, offer: 'FLAT ₹100 OFF', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80' },
    { id: 'r5', name: 'Smash Burger Co.', cuisine: 'Burgers • Fries • Shakes', rating: 4.5, time: '20-28 min', priceForTwo: 550, offer: 'FREE Fries on ₹349', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
    { id: 'r6', name: 'Sweet Cloud Bakery', cuisine: 'Desserts • Cakes • Brews', rating: 4.9, time: '15-20 min', priceForTwo: 400, offer: '15% OFF Desserts', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80' }
  ];

  const DISHES = [
    { id: 'f1', type: 'food', name: 'Hyderabadi Dum Biryani', restaurant: 'Spice Route Kitchen', category: 'Biryani', price: 299, rating: 4.8, veg: false, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80' },
    { id: 'f2', type: 'food', name: 'Margherita Artisan Pizza', restaurant: 'Crust & Hearth', category: 'Pizza', price: 349, rating: 4.7, veg: true, tag: 'Popular', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80' },
    { id: 'f3', type: 'food', name: 'Crispy Chicken Burger', restaurant: 'Smash Burger Co.', category: 'Burger', price: 219, rating: 4.6, veg: false, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
    { id: 'f4', type: 'food', name: 'Ghee Roast Masala Dosa', restaurant: 'Madras Filter House', category: 'South Indian', price: 149, rating: 4.9, veg: true, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80' },
    { id: 'f5', type: 'food', name: 'Schezwan Hakka Noodles', restaurant: 'Wok Express', category: 'Chinese', price: 229, rating: 4.4, veg: true, tag: 'Offer', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80' },
    { id: 'f6', type: 'food', name: 'Chocolate Lava Cake', restaurant: 'Sweet Cloud Bakery', category: 'Desserts', price: 169, rating: 4.9, veg: true, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80' },
    { id: 'f7', type: 'food', name: 'Iced Caramel Cold Coffee', restaurant: 'Sweet Cloud Bakery', category: 'Beverages', price: 139, rating: 4.6, veg: true, tag: 'Offer', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80' },
    { id: 'f8', type: 'food', name: 'Butter Chicken Rice Bowl', restaurant: 'Spice Route Kitchen', category: 'Biryani', price: 279, rating: 4.7, veg: false, tag: 'Offer', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80' },
    { id: 'f9', type: 'food', name: 'Paneer Tikka Crunch Wrap', restaurant: 'Spice Route Kitchen', category: 'Burger', price: 199, rating: 4.5, veg: true, tag: 'Popular', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=80' },
    { id: 'f10', type: 'food', name: 'Farmhouse Loaded Pizza', restaurant: 'Crust & Hearth', category: 'Pizza', price: 429, rating: 4.6, veg: true, tag: 'Offer', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80' }
  ];

  const PRODUCTS = [
    { id: 'p1', type: 'shop', name: 'SoundCore Pro ANC Wireless Headphones', brand: 'AcousticLabs', category: 'Electronics', price: 2999, mrp: 5499, rating: 4.7, reviews: 1840, tags: ['Trending', 'Best Deals'], img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
    { id: 'p2', type: 'shop', name: 'PulseFit AMOLED Smartwatch Series 5', brand: 'ChronoX', category: 'Accessories', price: 3499, mrp: 6999, rating: 4.6, reviews: 920, tags: ['Trending', 'Best Deals'], img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
    { id: 'p3', type: 'shop', name: '100% Cotton Oversized Charcoal Hoodie', brand: 'UrbanThread', category: 'Fashion', price: 1199, mrp: 2499, rating: 4.5, reviews: 640, tags: ['Trending'], img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80' },
    { id: 'p4', type: 'shop', name: 'Barista Home Espresso Maker 15-Bar', brand: 'BrewCraft', category: 'Home Appliances', price: 7999, mrp: 12999, rating: 4.8, reviews: 412, tags: ['Best Deals'], img: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=80' },
    { id: 'p5', type: 'shop', name: 'Digital Rapid Air Fryer 4.2L', brand: 'VoltKitchen', category: 'Home Appliances', price: 4299, mrp: 7999, rating: 4.6, reviews: 1120, tags: ['Trending', 'Best Deals'], img: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=500&q=80' },
    { id: 'p6', type: 'shop', name: 'Velocity Mesh Running Sneakers', brand: 'StridePro', category: 'Fashion', price: 1999, mrp: 3999, rating: 4.5, reviews: 785, tags: ['Best Deals'], img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80' },
    { id: 'p7', type: 'shop', name: 'Glow 15% Vitamin C Face Serum 30ml', brand: 'DermaPure', category: 'Beauty', price: 549, mrp: 899, rating: 4.7, reviews: 2150, tags: ['Trending'], img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80' },
    { id: 'p8', type: 'shop', name: 'Premium California Organic Almonds 500g', brand: 'FarmFresh', category: 'Grocery', price: 499, mrp: 699, rating: 4.8, reviews: 1530, tags: ['Trending'], img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=500&q=80' },
    { id: 'p9', type: 'shop', name: 'Extra Virgin Cold-Pressed Olive Oil 1L', brand: 'OliveVale', category: 'Grocery', price: 899, mrp: 1299, rating: 4.6, reviews: 640, tags: ['Best Deals'], img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80' },
    { id: 'p10', type: 'shop', name: 'RGB Compact Mechanical Keyboard', brand: 'KeyForge', category: 'Electronics', price: 2499, mrp: 4499, rating: 4.8, reviews: 870, tags: ['Trending'], img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80' },
    { id: 'p11', type: 'shop', name: 'Apex 5G Smartphone (8GB/128GB)', brand: 'NovaMobile', category: 'Mobiles', price: 18999, mrp: 23999, rating: 4.6, reviews: 1420, tags: ['Trending', 'Best Deals'], img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80' },
    { id: 'p12', type: 'shop', name: 'Polarized Classic Aviator Sunglasses', brand: 'OptiVue', category: 'Accessories', price: 799, mrp: 1599, rating: 4.4, reviews: 390, tags: ['Best Deals'], img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80' }
  ];

  const COUPONS = {
    BITE150: { discount: 150, min: 699, desc: 'Flat ₹150 off orders above ₹699' },
    FIRST100: { discount: 100, min: 299, desc: 'Flat ₹100 off your first order' }
  };

  const ALL_ITEMS = [...DISHES, ...PRODUCTS];

  // ==================== STATE (localStorage persisted) ====================
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('bitecart_' + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem('bitecart_' + key, JSON.stringify(val)); } catch {}
    }
  };

  let state = {
    cart: store.get('cart', []),
    wishlist: store.get('wishlist', []),
    recent: store.get('recent', []),
    location: store.get('location', { city: 'Chennai', pin: '600001' }),
    user: store.get('user', null),
    coupon: store.get('coupon', null),
    catGroup: 'food',
    foodTab: 'All',
    foodCategory: null,
    shopTab: 'All',
    sortBy: 'featured'
  };

  function persist() {
    store.set('cart', state.cart);
    store.set('wishlist', state.wishlist);
    store.set('recent', state.recent);
    store.set('location', state.location);
    store.set('user', state.user);
    store.set('coupon', state.coupon);
  }

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');

  function showToast(msg, type = 'success') {
    const container = $('#toastContainer');
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'warn' ? ' warn' : '');
    el.innerHTML = `<i class="fa-solid ${type === 'warn' ? 'fa-circle-info' : 'fa-circle-check'}"></i><span>${msg}</span>`;
    container.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2500);
  }

  function getCartQty(id) {
    const item = state.cart.find(c => c.id === id);
    return item ? item.qty : 0;
  }

  function calcTotals() {
    const subtotal = state.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
    const delivery = subtotal === 0 ? 0 : (subtotal >= 499 ? 0 : 40);
    let discount = 0;
    if (state.coupon && COUPONS[state.coupon]) {
      const rule = COUPONS[state.coupon];
      if (subtotal >= rule.min) discount = rule.discount;
    }
    const total = Math.max(0, subtotal + delivery - discount);
    return { subtotal, delivery, discount, total };
  }

  // ==================== CART / WISHLIST ACTIONS ====================
  function addToCart(id, openDrawerAfter = false) {
    const item = ALL_ITEMS.find(x => x.id === id);
    if (!item) return;
    const existing = state.cart.find(c => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: item.id,
        type: item.type,
        name: item.name,
        price: item.price,
        img: item.img,
        meta: item.type === 'food' ? item.restaurant : item.brand,
        qty: 1
      });
    }
    persist();
    renderAllDynamic();
    showToast(`${item.name} added to cart`);
    if (openDrawerAfter) openCheckout();
  }

  function updateQty(id, delta) {
    const idx = state.cart.findIndex(c => c.id === id);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    persist();
    renderAllDynamic();
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter(c => c.id !== id);
    persist();
    renderAllDynamic();
    showToast('Item removed from cart', 'warn');
  }

  function toggleWishlist(id) {
    const idx = state.wishlist.indexOf(id);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast('Removed from wishlist', 'warn');
    } else {
      state.wishlist.push(id);
      showToast('Saved to wishlist');
    }
    persist();
    renderProducts();
    renderWishlist();
    updateHeaderCounts();
  }

  function addToRecent(id) {
    state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 6);
    persist();
    renderRecent();
  }

  // ==================== RENDERING ====================
  function updateHeaderCounts() {
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    $('#cartCount').textContent = count;
    $('#wishlistCount').textContent = state.wishlist.length;
    const locText = `${state.location.city}, ${state.location.pin}`;
    $('#locationLabel').textContent = locText;
    $('#mobileLocationLabel').textContent = locText;
    $('#accountLabel').textContent = state.user ? state.user.name.split(' ')[0] : 'Account';
  }

  function renderCategories() {
    const list = CATEGORIES[state.catGroup];
    $('#categoryStrip').innerHTML = list.map(c => `
      <button type="button" class="cat-card ${state.foodCategory === c.id || state.shopTab === c.id ? 'active' : ''}" data-cat-click="${c.id}" data-cat-type="${state.catGroup}">
        <img class="cat-img" src="${c.img}" alt="${c.label}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
        <div class="cat-name">${c.label}</div>
        <div class="cat-type">${state.catGroup === 'food' ? 'Food' : 'Shop'}</div>
      </button>
    `).join('');
  }

  function renderRestaurants() {
    const grid = $('#restaurantsGrid');
    grid.innerHTML = RESTAURANTS.map(r => `
      <article class="rest-card" data-rest-name="${r.name}">
        <div class="rest-img-wrap">
          <img src="${r.img}" alt="${r.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
          <span class="rest-offer-badge">${r.offer}</span>
        </div>
        <div class="rest-body">
          <div class="rest-top">
            <h3 class="rest-name">${r.name}</h3>
            <span class="rating-pill"><i class="fa-solid fa-star" style="font-size:10px;"></i> ${r.rating}</span>
          </div>
          <p class="rest-cuisine">${r.cuisine}</p>
          <div class="rest-meta">
            <span><i class="fa-regular fa-clock" style="color:var(--primary);"></i> ${r.time}</span>
            <span>₹${r.priceForTwo} for two</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderDishes() {
    const restWrap = $('#restaurantsContainer');
    const dishWrap = $('#dishesContainer');
    const clearBtn = $('#clearFoodFilterBtn');

    restWrap.style.display = state.foodTab === 'Popular Dishes' || state.foodTab === 'Best Sellers' ? 'none' : 'block';
    dishWrap.style.display = state.foodTab === 'Top Restaurants' ? 'none' : 'block';

    let filtered = [...DISHES];
    if (state.foodCategory) {
      filtered = filtered.filter(d => d.category === state.foodCategory);
      $('#dishesHeading').textContent = `${state.foodCategory} Dishes`;
      clearBtn.style.display = 'inline-flex';
    } else if (state.foodTab === 'Best Sellers') {
      filtered = filtered.filter(d => d.tag === 'Bestseller');
      $('#dishesHeading').textContent = 'Bestselling Dishes';
      clearBtn.style.display = 'none';
    } else if (state.foodTab === 'Special Offers') {
      filtered = filtered.filter(d => d.tag === 'Offer');
      $('#dishesHeading').textContent = 'Dishes With Special Offers';
      clearBtn.style.display = 'none';
    } else {
      $('#dishesHeading').textContent = 'Popular Dishes';
      clearBtn.style.display = 'none';
    }

    if (!filtered.length) {
      $('#dishesGrid').innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fa-solid fa-utensils"></i><h4>No dishes found</h4><p>Try another category.</p></div>`;
      return;
    }

    $('#dishesGrid').innerHTML = filtered.map(d => {
      const qty = getCartQty(d.id);
      return `
        <article class="dish-card">
          <div class="dish-img-wrap">
            <img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            <span class="veg-dot ${d.veg ? 'veg' : 'nonveg'}" title="${d.veg ? 'Veg' : 'Non-Veg'}"></span>
            <span class="dish-tag">${d.tag}</span>
          </div>
          <div class="dish-body">
            <h4 class="dish-name">${d.name}</h4>
            <p class="dish-rest">${d.restaurant}</p>
            <div class="dish-footer">
              <div class="dish-price-group">
                <span class="dish-price">${formatINR(d.price)}</span>
                <span class="dish-rating"><i class="fa-solid fa-star"></i> ${d.rating}</span>
              </div>
              ${qty === 0
                ? `<button class="add-btn" data-add="${d.id}">ADD</button>`
                : `<div class="qty-stepper"><button data-dec="${d.id}">−</button><span>${qty}</span><button data-inc="${d.id}">+</button></div>`
              }
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderProducts() {
    let list = [...PRODUCTS];
    if (state.shopTab === 'Trending') list = list.filter(p => p.tags.includes('Trending'));
    else if (state.shopTab === 'Best Deals') list = list.filter(p => p.tags.includes('Best Deals'));
    else if (state.shopTab === 'Home Appliances') list = list.filter(p => p.category === 'Home Appliances' || p.category === 'Beauty');
    else if (state.shopTab !== 'All') list = list.filter(p => p.category === state.shopTab);

    if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    if (!list.length) {
      $('#productsGrid').innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fa-solid fa-box-open"></i><h4>No products match</h4><p>Switch tabs to explore more deals.</p></div>`;
      return;
    }

    $('#productsGrid').innerHTML = list.map(p => {
      const disc = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      const wished = state.wishlist.includes(p.id);
      return `
        <article class="product-card" data-view-product="${p.id}">
          <div class="product-img-wrap">
            <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            <span class="discount-badge">${disc}% OFF</span>
            <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
              <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
          </div>
          <div class="product-body">
            <span class="product-brand">${p.brand}</span>
            <h4 class="product-title">${p.name}</h4>
            <div class="product-rating">
              <span class="stars"><i class="fa-solid fa-star"></i> ${p.rating}</span>
              <span>(${p.reviews.toLocaleString('en-IN')})</span>
            </div>
            <div class="product-prices">
              <span class="price-now">${formatINR(p.price)}</span>
              <span class="price-old">${formatINR(p.mrp)}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-outline btn-sm" data-add="${p.id}">Add to Cart</button>
              <button class="btn btn-primary btn-sm" data-buy="${p.id}">Buy Now</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderRecent() {
    const sec = $('#recentSection');
    if (!state.recent.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    $('#recentStrip').innerHTML = state.recent.map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return '';
      return `
        <div class="recent-card" data-add="${p.id}" title="Click to add ${p.name}">
          <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="recent-card-info">
            <h4>${p.name}</h4>
            <span>${formatINR(p.price)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCart() {
    const body = $('#cartBody');
    const footer = $('#cartFooter');

    if (!state.cart.length) {
      body.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-bag-shopping"></i>
          <h4>Your cart is empty</h4>
          <p>Add delicious food or trending products to get started.</p>
          <div style="display:flex;gap:8px;justify-content:center;">
            <a href="#food-section" class="btn btn-primary btn-sm" data-close-drawers>Explore Food</a>
            <a href="#shop-section" class="btn btn-outline btn-sm" data-close-drawers>Shop Now</a>
          </div>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">
            <span class="badge ${item.type === 'food' ? 'badge-food' : 'badge-shop'}">${item.type === 'food' ? 'FOOD' : 'SHOP'}</span>
            <span>${item.meta}</span>
          </div>
          <div class="cart-item-actions">
            <div class="qty-stepper" style="height:29px;">
              <button data-dec="${item.id}">−</button>
              <span>${item.qty}</span>
              <button data-inc="${item.id}">+</button>
            </div>
            <div style="text-align:right;">
              <strong style="display:block;font-size:14px;">${formatINR(item.price * item.qty)}</strong>
              <button class="remove-link" data-remove="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    const { subtotal, delivery, discount, total } = calcTotals();
    footer.innerHTML = `
      <form class="coupon-box" id="couponForm">
        <input type="text" id="couponInput" placeholder="Coupon (BITE150 / FIRST100)" value="${state.coupon || ''}" />
        <button type="submit" class="btn btn-dark btn-sm">Apply</button>
      </form>
      ${state.coupon ? `<div style="font-size:11.5px;color:var(--success);font-weight:600;margin:-8px 0 10px;">Applied: ${state.coupon} (${COUPONS[state.coupon]?.desc || ''})</div>` : ''}
      <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery Fee ${subtotal >= 499 ? '(Free above ₹499)' : ''}</span><span>${delivery === 0 ? '<strong style="color:var(--success);">FREE</strong>' : formatINR(delivery)}</span></div>
      ${discount > 0 ? `<div class="summary-row discount"><span>Coupon Discount</span><span>−${formatINR(discount)}</span></div>` : ''}
      <div class="summary-row total"><span>Total Payable</span><span>${formatINR(total)}</span></div>
      <button class="btn btn-primary btn-block" id="proceedCheckoutBtn" style="margin-top:12px;">Proceed to Checkout • ${formatINR(total)}</button>
    `;
  }

  function renderWishlist() {
    const body = $('#wishlistBody');
    if (!state.wishlist.length) {
      body.innerHTML = `
        <div class="empty-state">
          <i class="fa-regular fa-heart"></i>
          <h4>No saved items yet</h4>
          <p>Tap the heart icon on any product to save it here.</p>
        </div>
      `;
      return;
    }
    body.innerHTML = state.wishlist.map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="cart-item-info">
            <div class="cart-item-title">${p.name}</div>
            <div class="cart-item-sub">${p.brand} • <strong>${formatINR(p.price)}</strong></div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-primary btn-sm" data-move-cart="${p.id}">Move to Cart</button>
              <button class="btn btn-outline btn-sm" data-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderAllDynamic() {
    updateHeaderCounts();
    renderCategories();
    renderDishes();
    renderProducts();
    renderCart();
    renderWishlist();
    renderRecent();
  }

  // ==================== OVERLAYS, DRAWERS, MODALS ====================
  function closeAllOverlays() {
    $('#globalOverlay').classList.remove('open');
    $$('.drawer').forEach(d => d.classList.remove('open'));
    $$('.modal').forEach(m => m.classList.remove('open'));
    $('#mobileNavDrawer').classList.remove('open');
  }

  function openDrawer(id) {
    closeAllOverlays();
    $('#globalOverlay').classList.add('open');
    $(id).classList.add('open');
  }

  function openModal(id) {
    closeAllOverlays();
    $('#globalOverlay').classList.add('open');
    $(id).classList.add('open');
  }

  function openCheckout() {
    if (!state.cart.length) {
      showToast('Your cart is empty', 'warn');
      return;
    }
    const { subtotal, delivery, discount, total } = calcTotals();
    $('#checkoutContent').innerHTML = `
      <div class="checkout-grid">
        <form id="checkoutForm">
          <h4 style="font-size:15px;font-weight:800;margin-bottom:12px;">Customer &amp; Delivery Details</h4>
          <div class="form-row">
            <div class="form-group">
              <label>Full Name *</label>
              <input type="text" class="form-control" id="coName" value="${state.user ? state.user.name : ''}" placeholder="Arjun Mehta" required />
            </div>
            <div class="form-group">
              <label>Phone Number *</label>
              <input type="tel" class="form-control" id="coPhone" placeholder="9876543210" required />
            </div>
          </div>
          <div class="form-group">
            <label>Email Address *</label>
            <input type="email" class="form-control" id="coEmail" value="${state.user ? state.user.email : ''}" placeholder="you@example.com" required />
          </div>
          <div class="form-group">
            <label>Street Address / Flat No. *</label>
            <textarea class="form-control" id="coAddress" rows="2" placeholder="14, Lake View Road, Near Metro Station" required></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>City</label>
              <input type="text" class="form-control" value="${state.location.city}" required />
            </div>
            <div class="form-group">
              <label>Pincode</label>
              <input type="text" class="form-control" value="${state.location.pin}" required />
            </div>
          </div>
          <h4 style="font-size:15px;font-weight:800;margin:8px 0 10px;">Payment Method (Demo Simulation)</h4>
          <div class="pay-options" id="payOptions">
            <button type="button" class="pay-opt active" data-pay="UPI"><i class="fa-solid fa-mobile-screen"></i><br/>UPI</button>
            <button type="button" class="pay-opt" data-pay="Card"><i class="fa-regular fa-credit-card"></i><br/>Card</button>
            <button type="button" class="pay-opt" data-pay="COD"><i class="fa-solid fa-money-bill-wave"></i><br/>COD</button>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Place Order • ${formatINR(total)}</button>
        </form>
        <div class="checkout-summary-box">
          <h4 style="font-size:15px;font-weight:800;margin-bottom:12px;">Order Summary (${state.cart.reduce((s,c)=>s+c.qty,0)} items)</h4>
          <div style="max-height:190px;overflow-y:auto;margin-bottom:12px;">
            ${state.cart.map(i => `
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:7px;gap:8px;">
                <span>${i.qty}× ${i.name}</span>
                <strong>${formatINR(i.price * i.qty)}</strong>
              </div>
            `).join('')}
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
          <div class="summary-row"><span>Delivery Fee</span><span>${delivery === 0 ? 'FREE' : formatINR(delivery)}</span></div>
          ${discount > 0 ? `<div class="summary-row discount"><span>Discount (${state.coupon})</span><span>−${formatINR(discount)}</span></div>` : ''}
          <div class="summary-row total"><span>Total Payable</span><span>${formatINR(total)}</span></div>
        </div>
      </div>
    `;
    openModal('#checkoutModal');

    $$('#payOptions .pay-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#payOptions .pay-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = 'BC' + Math.floor(100000 + Math.random() * 900000);
      const customerName = $('#coName').value.trim();
      state.cart = [];
      state.coupon = null;
      persist();
      renderAllDynamic();
      $('#checkoutContent').innerHTML = `
        <div class="empty-state" style="padding:32px 16px;">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--success-bg);color:var(--success);display:flex;align-items:center;justify-content:center;font-size:32px;margin:0 auto 16px;">
            <i class="fa-solid fa-check"></i>
          </div>
          <h3 style="font-size:24px;font-weight:800;margin-bottom:6px;">Order Confirmed!</h3>
          <p>Thank you, <strong>${customerName}</strong>. Your BiteCart order <strong>#${orderId}</strong> is being prepared.</p>
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;max-width:340px;margin:0 auto 20px;font-size:13.5px;">
            <div><strong>Estimated Delivery:</strong> 25–35 mins (Food) • 2 hrs (Shop)</div>
            <div style="margin-top:4px;color:var(--muted);">Delivering to ${state.location.city}, ${state.location.pin}</div>
          </div>
          <button class="btn btn-primary" data-close-modals>Continue Shopping</button>
        </div>
      `;
      showToast(`Order #${orderId} placed successfully!`);
    });
  }

  // ==================== SEARCH ====================
  function runGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const section = $('#searchResultsSection');
    if (!q) {
      section.classList.remove('show');
      return;
    }
    const matches = ALL_ITEMS.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.restaurant && item.restaurant.toLowerCase().includes(q)) ||
      (item.brand && item.brand.toLowerCase().includes(q))
    );
    section.classList.add('show');
    $('#searchResultsTitle').textContent = `Results for "${query}"`;
    $('#searchResultsCount').textContent = `${matches.length} item${matches.length === 1 ? '' : 's'} found`;
    if (!matches.length) {
      $('#searchResultsGrid').innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;padding:28px;">
          <i class="fa-solid fa-magnifying-glass"></i>
          <h4>No results found</h4>
          <p>Try searching for "Biryani", "Pizza", "Headphones", or "Hoodie".</p>
        </div>
      `;
    } else {
      $('#searchResultsGrid').innerHTML = matches.map(item => `
        <article class="dish-card">
          <div class="dish-img-wrap">
            <img src="${item.img}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'" />
            <span class="dish-tag">${item.type === 'food' ? 'FOOD' : 'SHOP'}</span>
          </div>
          <div class="dish-body">
            <h4 class="dish-name">${item.name}</h4>
            <p class="dish-rest">${item.type === 'food' ? item.restaurant : item.brand}</p>
            <div class="dish-footer">
              <span class="dish-price">${formatINR(item.price)}</span>
              <button class="add-btn" data-add="${item.id}">ADD</button>
            </div>
          </div>
        </article>
      `).join('');
    }
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateSearchDropdown(query) {
    const drop = $('#searchDropdown');
    const q = query.trim().toLowerCase();
    $('#searchClear').classList.toggle('show', q.length > 0);
    if (!q) { drop.classList.remove('open'); return; }
    const matches = ALL_ITEMS.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.restaurant && item.restaurant.toLowerCase().includes(q)) ||
      (item.brand && item.brand.toLowerCase().includes(q))
    ).slice(0, 6);

    if (!matches.length) {
      drop.innerHTML = `<div style="padding:14px;text-align:center;font-size:13px;color:var(--muted);">No matches found for "${query}"</div>`;
    } else {
      drop.innerHTML = matches.map(m => `
        <div class="search-drop-item" data-add="${m.id}">
          <img src="${m.img}" alt="${m.name}" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="search-drop-meta">
            <div class="search-drop-title">${m.name}</div>
            <div class="search-drop-sub">${m.type === 'food' ? m.restaurant : m.brand} • ${m.type.toUpperCase()}</div>
          </div>
          <span class="search-drop-price">${formatINR(m.price)}</span>
        </div>
      `).join('');
    }
    drop.classList.add('open');
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener('click', (e) => {
    const target = e.target;

    if (!target.closest('.search-wrapper')) $('#searchDropdown').classList.remove('open');

    if (target.closest('[data-close-drawers]') || target.closest('[data-close-modals]') || target.id === 'globalOverlay' || target.id === 'mobileNavOverlay' || target.id === 'mobileNavClose') {
      closeAllOverlays();
      return;
    }

    const addBtn = target.closest('[data-add]');
    if (addBtn) { e.stopPropagation(); addToCart(addBtn.dataset.add, false); return; }

    const buyBtn = target.closest('[data-buy]');
    if (buyBtn) { e.stopPropagation(); addToCart(buyBtn.dataset.buy, true); return; }

    const incBtn = target.closest('[data-inc]');
    if (incBtn) { updateQty(incBtn.dataset.inc, 1); return; }
    const decBtn = target.closest('[data-dec]');
    if (decBtn) { updateQty(decBtn.dataset.dec, -1); return; }
    const remBtn = target.closest('[data-remove]');
    if (remBtn) { removeFromCart(remBtn.dataset.remove); return; }

    const wishBtn = target.closest('[data-wish]');
    if (wishBtn) { e.stopPropagation(); toggleWishlist(wishBtn.dataset.wish); return; }

    const moveBtn = target.closest('[data-move-cart]');
    if (moveBtn) {
      const id = moveBtn.dataset.moveCart;
      addToCart(id, false);
      state.wishlist = state.wishlist.filter(x => x !== id);
      persist();
      renderWishlist();
      updateHeaderCounts();
      return;
    }

    const groupBtn = target.closest('[data-cat-group]');
    if (groupBtn) {
      $$('[data-cat-group]').forEach(b => b.classList.remove('active'));
      groupBtn.classList.add('active');
      state.catGroup = groupBtn.dataset.catGroup;
      renderCategories();
      return;
    }

    const catCard = target.closest('[data-cat-click]');
    if (catCard) {
      const id = catCard.dataset.catClick;
      const type = catCard.dataset.catType;
      if (type === 'food') {
        state.foodCategory = id;
        state.foodTab = 'All';
        $$('#foodTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.foodTab === 'All'));
        renderDishes();
        $('#food-section').scrollIntoView({ behavior: 'smooth' });
      } else {
        state.shopTab = id === 'Beauty' ? 'Home Appliances' : id;
        $$('#shopTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.shopTab === state.shopTab));
        renderProducts();
        $('#shop-section').scrollIntoView({ behavior: 'smooth' });
      }
      renderCategories();
      return;
    }

    const quickCat = target.closest('[data-quick-cat]');
    if (quickCat) {
      const cat = quickCat.dataset.quickCat;
      state.shopTab = cat;
      $$('#shopTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.shopTab === cat));
      renderProducts();
      $('#mobileNavDrawer').classList.remove('open');
    }

    const foodTab = target.closest('[data-food-tab]');
    if (foodTab) {
      state.foodTab = foodTab.dataset.foodTab;
      state.foodCategory = null;
      $$('#foodTabs .tab-btn').forEach(b => b.classList.remove('active'));
      foodTab.classList.add('active');
      renderDishes();
      return;
    }

    const shopTab = target.closest('[data-shop-tab]');
    if (shopTab) {
      state.shopTab = shopTab.dataset.shopTab;
      $$('#shopTabs .tab-btn').forEach(b => b.classList.remove('active'));
      shopTab.classList.add('active');
      renderProducts();
      return;
    }

    const couponBtn = target.closest('[data-apply-coupon]');
    if (couponBtn) {
      const code = couponBtn.dataset.applyCoupon;
      state.coupon = code;
      persist();
      renderCart();
      showToast(`Coupon ${code} applied to cart!`);
      openDrawer('#cartDrawer');
      return;
    }

    const offerAction = target.closest('[data-offer-action]');
    if (offerAction) {
      const act = offerAction.dataset.offerAction;
      if (act === 'food-offers') {
        state.foodTab = 'Special Offers';
        renderDishes();
        $('#food-section').scrollIntoView({ behavior: 'smooth' });
      } else if (act === 'electronics') {
        state.shopTab = 'Electronics';
        $$('#shopTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.shopTab === 'Electronics'));
        renderProducts();
        $('#shop-section').scrollIntoView({ behavior: 'smooth' });
      } else if (act === 'best-deals') {
        state.shopTab = 'Best Deals';
        $$('#shopTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.shopTab === 'Best Deals'));
        renderProducts();
        $('#shop-section').scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (target.id === 'proceedCheckoutBtn') { openCheckout(); return; }

    const cityChip = target.closest('.city-chip');
    if (cityChip) {
      state.location = { city: cityChip.dataset.city, pin: cityChip.dataset.pin };
      persist();
      updateHeaderCounts();
      closeAllOverlays();
      showToast(`Delivery location set to ${state.location.city}`);
      return;
    }

    const viewProd = target.closest('[data-view-product]');
    if (viewProd && !target.closest('button')) addToRecent(viewProd.dataset.viewProduct);

    if (target.closest('.mobile-nav-item')) $('#mobileNavDrawer').classList.remove('open');
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'couponForm') {
      e.preventDefault();
      const code = $('#couponInput').value.trim().toUpperCase();
      if (COUPONS[code]) {
        state.coupon = code;
        persist();
        renderCart();
        showToast(`Coupon ${code} applied!`);
      } else {
        showToast('Invalid code. Try BITE150 or FIRST100', 'warn');
      }
    }
  });

  // ==================== STATIC BINDINGS ====================
  $('#cartBtn').addEventListener('click', () => openDrawer('#cartDrawer'));
  $('#wishlistBtn').addEventListener('click', () => openDrawer('#wishlistDrawer'));
  $('#locationBtn').addEventListener('click', () => openModal('#locationModal'));
  $('#mobileLocationBtn').addEventListener('click', () => openModal('#locationModal'));
  $('#accountBtn').addEventListener('click', () => openModal('#authModal'));
  $('#mobileMenuBtn').addEventListener('click', () => $('#mobileNavDrawer').classList.add('open'));
  $('#clearFoodFilterBtn').addEventListener('click', () => { state.foodCategory = null; renderDishes(); renderCategories(); });
  $('#resetSearchBtn').addEventListener('click', () => {
    $('#globalSearch').value = '';
    $('#mobileSearch').value = '';
    $('#searchClear').classList.remove('show');
    $('#searchResultsSection').classList.remove('show');
  });
  $('#searchClear').addEventListener('click', () => {
    $('#globalSearch').value = '';
    $('#searchDropdown').classList.remove('open');
    $('#searchClear').classList.remove('show');
    $('#searchResultsSection').classList.remove('show');
  });

  $('#globalSearch').addEventListener('input', (e) => updateSearchDropdown(e.target.value));
  $('#globalSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      $('#searchDropdown').classList.remove('open');
      runGlobalSearch(e.target.value);
    }
  });
  $('#mobileSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runGlobalSearch(e.target.value);
  });
  $('#heroSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    runGlobalSearch($('#heroSearchInput').value);
  });

  $('#sortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  $('#pincodeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = $('#customPincode').value.trim();
    if (!/^\d{6}$/.test(pin)) {
      showToast('Please enter a valid 6-digit pincode', 'warn');
      return;
    }
    state.location = { city: 'Custom Area', pin };
    persist();
    updateHeaderCounts();
    closeAllOverlays();
    showToast(`Pincode updated to ${pin}`);
  });

  $$('[data-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-auth-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isSignup = btn.dataset.authTab === 'signup';
      $('#authNameGroup').style.display = isSignup ? 'block' : 'none';
      $('#authSubmitBtn').textContent = isSignup ? 'Create Account' : 'Login to BiteCart';
    });
  });

  $('#authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#authEmail').value.trim();
    const nameInput = $('#authName').value.trim();
    const name = nameInput || email.split('@')[0] || 'User';
    state.user = { name, email };
    persist();
    updateHeaderCounts();
    closeAllOverlays();
    showToast(`Welcome back, ${name}!`);
  });

  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#newsletterEmail').value = '';
    showToast('Subscribed! Watch your inbox for flash coupons.');
  });

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    $('#siteHeader').classList.toggle('scrolled', y > 20);
    $('#backTopBtn').classList.toggle('show', y > 400);
  }, { passive: true });
  $('#backTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  renderRestaurants();
  renderAllDynamic();
})();