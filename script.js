// ============================================================
// موسيقاتي | Musiqati — script.js
// الكتاب المثال 17: دوال JavaScript التفاعلية
// ============================================================

const products = [
  {id:1, name:'Yamaha F310 Acoustic Guitar', name_ar:'جيتار أكوستيك ياماها F310', cat:'guitar', emoji:'🎸', img:'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop', price:85, oldPrice:110, badge:'sale', rating:5, reviews:128},
  {id:2, name:'Roland FP-30X Digital Piano', name_ar:'بيانو رقمي رولاند FP-30X', cat:'piano', emoji:'🎹', img:'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop', price:549, oldPrice:null, badge:'new', rating:5, reviews:89},
  {id:3, name:'Pearl Export Drum Kit', name_ar:'طقم درامز بيرل إكسبورت', cat:'drums', emoji:'🥁', img:'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400&h=300&fit=crop', price:420, oldPrice:520, badge:'sale', rating:4, reviews:54},
  {id:4, name:'Fender Stratocaster Electric', name_ar:'جيتار كهربائي فيندر', cat:'guitar', emoji:'🎸', img:'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400&h=300&fit=crop', price:399, oldPrice:null, badge:'hot', rating:5, reviews:201},
  {id:5, name:'Stentor Student Violin', name_ar:'كمان ستينتور للطلاب', cat:'violin', emoji:'🎻', img:'data:image/webp;base64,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', price:95, oldPrice:120, badge:'sale', rating:4, reviews:37},
  {id:6, name:'Arabic Oud Professional', name_ar:'عود عربي احترافي', cat:'oud', emoji:'🪕', img:'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop', price:220, oldPrice:null, badge:'new', rating:5, reviews:62},
  {id:7, name:'Shure SM58 Microphone', name_ar:'مايكروفون شور SM58', cat:'mic', emoji:'🎤', img:'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=300&fit=crop', price:99, oldPrice:null, badge:'hot', rating:5, reviews:315},
  {id:8, name:'Guitar Accessories Pack', name_ar:'حزمة إكسسوارات الجيتار', cat:'accessories', emoji:'🎙️', img:'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=300&fit=crop', price:25, oldPrice:35, badge:'sale', rating:4, reviews:88},
  {id:9, name:'Casio CT-X700 Keyboard', name_ar:'كيبورد كاسيو CT-X700', cat:'piano', emoji:'🎹', img:'https://images.unsplash.com/photo-1603739903239-8b6e64c3b185?w=400&h=300&fit=crop', price:149, oldPrice:180, badge:'sale', rating:4, reviews:143},
  {id:10, name:'Student Flute', name_ar:'فلوت للطلاب', cat:'flute', emoji:'🪗', img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', price:75, oldPrice:null, badge:'new', rating:4, reviews:29},
  {id:11, name:'Cajon Drum Box', name_ar:'صندوق الكاخون', cat:'drums', emoji:'🥁', img:'https://images.unsplash.com/photo-1544731612-de7f96afe55f?w=400&h=300&fit=crop', price:65, oldPrice:80, badge:'sale', rating:5, reviews:47},
  {id:12, name:'Premium Guitar Strings', name_ar:'أوتار جيتار بريميوم', cat:'accessories', emoji:'🎙️', img:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop', price:12, oldPrice:null, badge:'hot', rating:5, reviews:220},
];

let isArabic = false;
let isDark = true;
let cartCount = 0;
let currentStoreProducts = [...products];

// ============================================================
// LANGUAGE TOGGLE
// KEY FIX: targets only .nav-text spans — NOT the icon images
// يوتيوب: "Language Switcher JS" — Traversy Media
// ============================================================
function toggleLang() {
  isArabic = !isArabic;
  const btn = document.getElementById('lang-btn');

  if (isArabic) {
    document.body.classList.add('rtl');
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
    btn.textContent = 'English';
    document.getElementById('logo-ar').style.display = 'inline';
    document.getElementById('logo-en').style.display = 'none';
  } else {
    document.body.classList.remove('rtl');
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('dir', 'ltr');
    btn.textContent = 'عربي';
    document.getElementById('logo-ar').style.display = 'none';
    document.getElementById('logo-en').style.display = 'inline';
  }

  // Only update .nav-text spans — never touches img elements!
  document.querySelectorAll('.nav-text[data-en]').forEach(el => {
    const val = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    if (val) el.textContent = val;
  });

  // Update placeholders
  document.querySelectorAll('[data-placeholder-en]').forEach(el => {
    el.placeholder = isArabic ? el.getAttribute('data-placeholder-ar') : el.getAttribute('data-placeholder-en');
  });

  // Re-render products in correct language
  renderProducts('featured-grid', products.slice(0, 3));
  renderProducts('store-grid', currentStoreProducts);
}

// ============================================================
// THEME TOGGLE — dark / light mode
// يوتيوب: "Dark Mode CSS Variables" — Kevin Powell
// ============================================================
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('theme-icon').textContent = isDark ? '🌙' : '☀️';
}

// ============================================================
// PAGE NAVIGATION — الكتاب المثال 12: document.location
// ============================================================
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.remove('active');
    if (a.dataset.page === pageId) a.classList.add('active');
  });

  // Render cart when opening
  if (pageId === 'cart') renderCart();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// RENDER PRODUCTS — بناء بطاقات المنتجات
// ============================================================
function renderProducts(gridId, prods) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const catMap = { guitar:'جيتار', piano:'بيانو', drums:'درامز', violin:'كمان', oud:'عود', mic:'مايكروفون', accessories:'إكسسوارات', flute:'نفخيات' };

  grid.innerHTML = prods.map(p => `
    <div class="product-card">
      <div class="product-img" style="padding:0;overflow:hidden;position:relative;">
        ${p.badge ? `<div class="product-badge badge-${p.badge}" style="position:absolute;top:12px;left:12px;z-index:2;">${p.badge==='sale'?'SALE':p.badge==='new'?'NEW':'HOT🔥'}</div>` : ''}
        <div class="product-wishlist" onclick="showToast('❤️ ${isArabic ? 'أُضيف للمفضلة' : 'Added to wishlist'}!')" style="position:absolute;top:12px;right:12px;z-index:2;">♡</div>
        <img
          src="${p.img}"
          alt="${isArabic ? p.name_ar : p.name}"
          style="width:100%;height:100%;object-fit:cover;transition:transform 0.4s ease;"
          onmouseover="this.style.transform='scale(1.07)'"
          onmouseout="this.style.transform='scale(1)'"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <span style="display:none;font-size:4rem;width:100%;height:200px;align-items:center;justify-content:center;">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${isArabic ? (catMap[p.cat] || p.cat) : p.cat}</div>
        <div class="product-name">${isArabic ? p.name_ar : p.name}</div>
        <div class="product-rating">
          <div class="stars">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</div>
          <div class="rating-count">(${p.reviews})</div>
        </div>
        <div class="product-bottom">
          <div class="product-price">
            ${p.price} JD
            ${p.oldPrice ? `<span class="old-price">${p.oldPrice} JD</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="addToCart()">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ============================================================
// FILTER & SEARCH
// ============================================================
function filterProducts(cat, el) {
  document.querySelectorAll('.filter-item').forEach(f => f.classList.remove('active'));
  if (el) el.classList.add('active');
  currentStoreProducts = cat === 'all' ? [...products] : products.filter(p => p.cat === cat);
  renderProducts('store-grid', currentStoreProducts);
}

function filterStore(cat) {
  showPage('store');
  setTimeout(() => filterProducts(cat, null), 50);
}

function searchProducts(q) {
  const lq = q.toLowerCase();
  currentStoreProducts = lq
    ? products.filter(p => p.name.toLowerCase().includes(lq) || p.name_ar.includes(lq))
    : [...products];
  renderProducts('store-grid', currentStoreProducts);
}

// ============================================================
// CART
// ============================================================
// addToCart is now defined below with full cart system

// ============================================================
// MODAL — تسجيل الدخول
// ============================================================
function openModal() { document.getElementById('modal-overlay').classList.add('open'); }
function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }
function closeModalOutside(e) { if (e.target.id === 'modal-overlay') closeModal(); }

function switchTab(btn, tab) {
  document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('login-form').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('register-form').style.display = tab === 'register' ? 'block' : 'none';
}

function socialLogin(provider) {
  closeModal();
  showToast(`✅ ${isArabic ? 'تسجيل بواسطة' : 'Logged in with'} ${provider}!`);
}

function handleLogin() {
  closeModal();
  showToast(isArabic ? '🎵 أهلًا بك في موسيقاتي!' : '🎵 Welcome to Musiqati!');
  document.querySelector('.login-btn').textContent = isArabic ? 'حسابي ▾' : 'My Account ▾';
}

// ============================================================
// FORM SUBMIT
// ============================================================
function submitForm() {
  showToast(isArabic ? '✅ تم إرسال رسالتك!' : '✅ Message sent! We\'ll reply soon.');
}

// ============================================================
// MOBILE MENU
// ============================================================
function toggleMobileMenu() {
  const m = document.getElementById('mobile-menu');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}

// ============================================================
// TOAST — الكتاب المثال 17: بديل لـ alert() بشكل أجمل
// ============================================================
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ============================================================
// SCROLL BUTTON
// ============================================================
window.addEventListener('scroll', () => {
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
});

// ============================================================
// COUNTDOWN TIMERS — الكتاب: JavaScript التفاعلي
// ============================================================
function buildTimer(id, hours) {
  const c = document.getElementById(id);
  if (!c) return;
  const units = [
    { l: isArabic ? 'ساعة' : 'HRS', v: hours },
    { l: isArabic ? 'دقيقة' : 'MIN', v: Math.floor(Math.random() * 59) },
    { l: isArabic ? 'ثانية' : 'SEC', v: Math.floor(Math.random() * 59) }
  ];
  c.innerHTML = units.map((u, i) =>
    `<div class="timer-unit"><span class="timer-num" id="${id}-${i}">${String(u.v).padStart(2,'0')}</span><span class="timer-label">${u.l}</span></div>`
  ).join('');
}

['timer1','timer2','timer3','timer4'].forEach((id, i) => buildTimer(id, 10 - i * 2));

setInterval(() => {
  ['timer1','timer2','timer3','timer4'].forEach(id => {
    const s = document.getElementById(id + '-2');
    if (!s) return;
    let v = parseInt(s.textContent);
    s.textContent = String(v <= 0 ? 59 : v - 1).padStart(2, '0');
  });
}, 1000);

// ============================================================
// INIT
// ============================================================
renderProducts('featured-grid', products.slice(0, 3));
renderProducts('store-grid', products);

// ============================================================
// CART SYSTEM — سلة التسوق الكاملة
// ============================================================
let cartItems = [];

function addToCart(productId) {
  // If called with id, add specific product; else add random featured
  const p = productId
    ? products.find(x => x.id === productId)
    : products[Math.floor(Math.random() * products.length)];
  if (!p) return;

  const existing = cartItems.find(i => i.id === p.id);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ ...p, qty: 1 });
  }

  // Update count badge
  const total = cartItems.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
  showToast(isArabic ? `🛒 أُضيف "${p.name_ar}" للسلة!` : `🛒 "${p.name}" added to cart!`);
  renderCart();
}

function removeFromCart(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  const total = cartItems.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
  renderCart();
  showToast(isArabic ? '🗑️ تم الحذف' : '🗑️ Removed');
}

function changeQty(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  const total = cartItems.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
  renderCart();
}

function renderCart() {
  const empty = document.getElementById('cart-empty');
  const container = document.getElementById('cart-items-container');
  const inner = document.getElementById('cart-items-inner');
  const summary = document.getElementById('cart-summary');
  if (!empty) return;

  if (cartItems.length === 0) {
    empty.style.display = 'block';
    container.style.display = 'none';
    summary.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  container.style.display = 'block';
  summary.style.display = 'block';

  const catMap = { guitar:'جيتار', piano:'بيانو', drums:'درامز', violin:'كمان', oud:'عود', mic:'مايكروفون', accessories:'إكسسوارات', flute:'نفخيات' };

  inner.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" class="cart-item-img"
        onerror="this.style.display='none'">
      <div class="cart-item-info">
        <div class="cart-item-cat">${isArabic ? (catMap[item.cat]||item.cat) : item.cat}</div>
        <div class="cart-item-name">${isArabic ? item.name_ar : item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(0)} JD</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-subtotal').textContent = subtotal.toFixed(0) + ' JD';
  document.getElementById('cart-total').textContent = subtotal.toFixed(0) + ' JD';
}

function applyPromo() {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  if (code === 'STUDENT15' || code === 'MUSIC10') {
    showToast(isArabic ? '🎉 تم تطبيق الكود! خصم 15%' : '🎉 Promo applied! 15% off');
  } else {
    showToast(isArabic ? '❌ كود غير صحيح' : '❌ Invalid promo code');
  }
}

function checkout() {
  if (cartItems.length === 0) {
    showToast(isArabic ? '🛒 السلة فارغة!' : '🛒 Cart is empty!');
    return;
  }
  showToast(isArabic ? '✅ تم تأكيد طلبك! شكراً 🎵' : '✅ Order confirmed! Thank you 🎵');
  cartItems = [];
  document.getElementById('cart-count').textContent = 0;
  renderCart();
}
