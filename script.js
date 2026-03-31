/* ============================================================
   FRESHHARVEST — script.js
   ============================================================ */

'use strict';

/* ─── PRODUCT DATA ─────────────────────────────────────────── */
const products = [
  {
    id: 1, name: 'Organic Strawberries', category: 'fruit',
    price: 4.99, unit: '250g',
    badge: 'Best Seller', badgeClass: '',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80',
  },
  {
    id: 2, name: 'Fresh Broccoli', category: 'vegetable',
    price: 2.49, unit: '500g',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 4.8',
    img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80',
  },
  {
    id: 3, name: 'Ripe Avocados', category: 'fruit',
    price: 3.99, unit: '2 pcs',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80',
  },
  {
    id: 4, name: 'Baby Spinach', category: 'vegetable',
    price: 3.29, unit: '200g',
    badge: 'Fresh Today', badgeClass: '',
    rating: '★★★★☆ 4.6',
    img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80',
  },
  {
    id: 5, name: 'Navel Oranges', category: 'fruit',
    price: 5.49, unit: '1 kg',
    badge: 'Best Seller', badgeClass: '',
    rating: '★★★★★ 4.8',
    img: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400&q=80',
  },
  {
    id: 6, name: 'Purple Carrots', category: 'vegetable',
    price: 2.99, unit: '500g',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★☆ 4.7',
    img: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&q=80',
  },
  {
    id: 7, name: 'Organic Mixed Berries', category: 'organic',
    price: 8.99, unit: '400g',
    badge: 'Organic Pack', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 5.0',
    img: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80',
  },
  {
    id: 8, name: 'Cherry Tomatoes', category: 'vegetable',
    price: 3.49, unit: '300g',
    badge: 'Fresh Today', badgeClass: '',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80',
  },
  {
    id: 9, name: 'Seedless Grapes', category: 'fruit',
    price: 6.49, unit: '500g',
    badge: 'Best Seller', badgeClass: '',
    rating: '★★★★★ 4.8',
    img: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&q=80',
  },
  {
    id: 10, name: 'Organic Veggie Box', category: 'organic',
    price: 19.99, unit: 'Box',
    badge: 'Organic Pack', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80',
  },
  {
    id: 11, name: 'Yellow Bell Peppers', category: 'vegetable',
    price: 4.29, unit: '3 pcs',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★☆ 4.5',
    img: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&q=80',
  },
  {
    id: 12, name: 'Blueberries', category: 'fruit',
    price: 5.99, unit: '200g',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 5.0',
    img: 'https://images.unsplash.com/photo-1457296898342-cdd24585d095?w=400&q=80',
  },
  {
    id: 13, name: 'Rainbow Chard', category: 'vegetable',
    price: 3.79, unit: '300g',
    badge: 'Fresh Today', badgeClass: '',
    rating: '★★★★☆ 4.6',
    img: 'https://images.unsplash.com/photo-1553398369-db3c66d7b2fc?w=400&q=80',
  },
  {
    id: 14, name: 'Tropical Fruit Box', category: 'organic',
    price: 24.99, unit: 'Box',
    badge: 'Organic Pack', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&q=80',
  },
  {
    id: 15, name: 'Kiwi Fruits', category: 'fruit',
    price: 4.49, unit: '4 pcs',
    badge: 'Best Seller', badgeClass: '',
    rating: '★★★★★ 4.8',
    img: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&q=80',
  },
  {
    id: 16, name: 'Garden Salad Pack', category: 'organic',
    price: 12.99, unit: 'Pack',
    badge: 'Organic Pack', badgeClass: 'product-badge--organic',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
  },
  {
    id: 17, name: 'Fresh Lemons', category: 'fruit',
    price: 2.99, unit: '4 pcs',
    badge: 'Fresh Today', badgeClass: '',
    rating: '★★★★☆ 4.7',
    img: 'https://images.unsplash.com/photo-1582474703939-f1c9fd4ef93f?w=400&q=80',
  },
  {
    id: 18, name: 'Red Radish', category: 'vegetable',
    price: 1.99, unit: 'Bunch',
    badge: 'Organic', badgeClass: 'product-badge--organic',
    rating: '★★★★☆ 4.5',
    img: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&q=80',
  },
  {
    id: 19, name: 'Fuji Apples', category: 'fruit',
    price: 5.29, unit: '1 kg',
    badge: 'Best Seller', badgeClass: '',
    rating: '★★★★★ 4.9',
    img: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=400&q=80',
  },
  {
    id: 20, name: 'Green Zucchini', category: 'vegetable',
    price: 2.79, unit: '2 pcs',
    badge: 'Fresh Today', badgeClass: '',
    rating: '★★★★☆ 4.6',
    img: 'https://images.unsplash.com/photo-1596591868231-05e808fd5e04?w=400&q=80',
  },
];

/* ─── STATE ─────────────────────────────────────────────────── */
let cart = [];                    // {id, name, price, img, unit, qty}
let quantities = {};              // per-product qty selectors
products.forEach(p => quantities[p.id] = 1);

/* ─── DOM REFERENCES ────────────────────────────────────────── */
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const navMenu     = document.getElementById('navMenu');
const cartBtn     = document.getElementById('cartBtn');
const cartClose   = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartBadge   = document.getElementById('cartBadge');
const cartItems   = document.getElementById('cartItems');
const cartEmpty   = document.getElementById('cartEmpty');
const cartFooter  = document.getElementById('cartFooter');
const cartTotal   = document.getElementById('cartTotal');
const toast       = document.getElementById('toast');
const toastMsg    = document.getElementById('toastMsg');
const productsGrid= document.getElementById('productsGrid');
const contactForm = document.getElementById('contactForm');

/* ─── NAVBAR: SCROLL & MOBILE ───────────────────────────────── */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNavLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

function updateActiveNavLink() {
  const sections = ['home','products','categories','about','contact'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

/* ─── CART OPEN/CLOSE ───────────────────────────────────────── */
function openCart()  { cartSidebar.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartSidebar.classList.remove('open'); document.body.style.overflow = ''; }
cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ─── CART LOGIC ────────────────────────────────────────────── */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const qty = quantities[productId] || 1;
  const existing = cart.find(i => i.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, img: product.img, unit: product.unit, qty });
  }

  renderCart();
  showToast(`🛒 ${product.name} added to cart!`);
  animateCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  renderCart();
}

function changeCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart();
}

function renderCart() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  // Badge
  cartBadge.textContent = count;
  cartBadge.classList.toggle('show', count > 0);

  // Empty state
  cartEmpty.style.display = cart.length === 0 ? 'flex' : 'none';
  cartFooter.style.display = cart.length === 0 ? 'none' : 'flex';

  // Clear existing items (keep empty notice)
  document.querySelectorAll('.cart-item').forEach(el => el.remove());

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = item.id;
    el.innerHTML = `
      <img class="cart-item__img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">$${(item.price * item.qty).toFixed(2)} <small>/ ${item.unit}</small></div>
        <div class="cart-item__qty">
          <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-remove" data-id="${item.id}" aria-label="Remove">🗑</button>
    `;
    cartItems.appendChild(el);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Delegate cart interactions
cartItems.addEventListener('click', e => {
  const id = parseInt(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains('cart-remove')) {
    removeFromCart(id);
  } else if (e.target.dataset.action === 'increase') {
    changeCartQty(id, 1);
  } else if (e.target.dataset.action === 'decrease') {
    changeCartQty(id, -1);
  }
});

function animateCartBadge() {
  cartBadge.style.transform = 'scale(1.6)';
  setTimeout(() => { cartBadge.style.transform = ''; }, 250);
}

/* ─── TOAST ─────────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ─── PRODUCT RENDERING ─────────────────────────────────────── */
function renderProducts(filter = 'all') {
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  productsGrid.innerHTML = '';

  filtered.forEach((product, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.06}s`;
    card.dataset.category = product.category;
    card.dataset.id = product.id;

    card.innerHTML = `
      <div class="product-card__img-wrap">
        <img
          src="${product.img}"
          alt="${product.name}"
          loading="lazy"
        />
        <span class="product-badge ${product.badgeClass}">${product.badge}</span>
        <button class="product-wishlist" aria-label="Wishlist">🤍</button>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="product-cat">${product.category}</span>
          <span class="product-rating">${product.rating}</span>
        </div>
        <div class="product-name">${product.name}</div>
        <div class="product-card__footer">
          <div class="product-price">
            $${product.price.toFixed(2)} <small>/ ${product.unit}</small>
          </div>
          <div class="product-qty">
            <button class="qty-btn-sm" data-action="decrease" data-id="${product.id}">−</button>
            <span class="qty-val" id="qty-${product.id}">${quantities[product.id]}</span>
            <button class="qty-btn-sm" data-action="increase" data-id="${product.id}">+</button>
          </div>
        </div>
        <button class="add-cart-btn" data-id="${product.id}">
          🛒 Add to Cart
        </button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// Delegate product grid interactions
productsGrid.addEventListener('click', e => {
  // Add to cart
  const cartButton = e.target.closest('.add-cart-btn');
  if (cartButton) {
    const id = parseInt(cartButton.dataset.id);
    addToCart(id);
    cartButton.textContent = '✅ Added!';
    cartButton.style.background = 'var(--green-dark)';
    setTimeout(() => {
      cartButton.innerHTML = '🛒 Add to Cart';
      cartButton.style.background = '';
    }, 1200);
    return;
  }

  // Qty buttons
  const qtyBtn = e.target.closest('.qty-btn-sm');
  if (qtyBtn) {
    const id = parseInt(qtyBtn.dataset.id);
    const action = qtyBtn.dataset.action;
    if (action === 'increase') {
      quantities[id] = (quantities[id] || 1) + 1;
    } else {
      quantities[id] = Math.max(1, (quantities[id] || 1) - 1);
    }
    const display = document.getElementById(`qty-${id}`);
    if (display) display.textContent = quantities[id];
    return;
  }

  // Wishlist
  const wishBtn = e.target.closest('.product-wishlist');
  if (wishBtn) {
    const current = wishBtn.textContent.trim();
    wishBtn.textContent = current === '🤍' ? '❤️' : '🤍';
    wishBtn.style.transform = 'scale(1.4)';
    setTimeout(() => { wishBtn.style.transform = ''; }, 300);
  }
});

/* ─── CATEGORY FILTER ───────────────────────────────────────── */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    const filter = card.dataset.filter;
    renderProducts(filter);
    // Smooth scroll to products
    setTimeout(() => {
      document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });
});

/* ─── SCROLL REVEAL ─────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ─── CONTACT FORM ──────────────────────────────────────────── */
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = '✅ Message Sent!';
  btn.style.background = 'var(--green-dark)';
  btn.disabled = true;
  showToast('💌 Thanks! We\'ll get back to you soon.');
  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = 'Send Message 💌';
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
});

/* ─── SMOOTH ANCHOR SCROLL ──────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ─── INIT ──────────────────────────────────────────────────── */
function init() {
  renderProducts();
  renderCart();
  observeReveal();

  // Stagger reveal for already-visible elements on load
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 150);
    });
  }, 100);
}

document.addEventListener('DOMContentLoaded', init);
