// ===== SCRIPT.JS — Shared JavaScript =====

// ---------- PRODUCT DATA (12 base, extended to 50+ in shop) ----------
const baseProducts = [
  { id:1, title:'Classic Leather', brand:'LUMINA', category:'leather', price:189, oldPrice:249, rating:5, reviews:128, img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop&q=80', badge:'Sale', colors:['#000','#8B4513','#333'], sizes:['S','M','L','XL'] },
  { id:2, title:'Bomber Jacket', brand:'LUMINA', category:'bomber', price:159, oldPrice:199, rating:4, reviews:95, img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80', badge:'Hot', colors:['#2c3e50','#8B0000'], sizes:['M','L','XL'] },
  { id:3, title:'Denim Rider', brand:'LUMINA', category:'denim', price:139, oldPrice:179, rating:5, reviews:210, img:'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&auto=format&fit=crop&q=80', badge:'New', colors:['#1e3a8a','#000'], sizes:['S','M','L'] },
  { id:4, title:'Hooded Puffer', brand:'LUMINA', category:'hooded', price:219, oldPrice:289, rating:4, reviews:76, img:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&auto=format&fit=crop&q=80', badge:'Sale', colors:['#000','#4a4a4a'], sizes:['M','L','XL','XXL'] },
  { id:5, title:'Winter Parka', brand:'LUMINA', category:'winter', price:259, oldPrice:329, rating:5, reviews:184, img:'https://images.unsplash.com/photo-1544022617-e1ca4a18e7f3?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1544022617-e1ca4a18e7f3?w=400&auto=format&fit=crop&q=80', badge:'Hot', colors:['#2d2d2d','#5d4e3b'], sizes:['L','XL','XXL'] },
  { id:6, title:'Sports Tech', brand:'LUMINA', category:'sports', price:179, oldPrice:219, rating:4, reviews:63, img:'https://images.unsplash.com/photo-1556906781-9a412b0f1fa9?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1556906781-9a412b0f1fa9?w=400&auto=format&fit=crop&q=80', badge:'New', colors:['#e63946','#1d3557'], sizes:['S','M','L'] },
  { id:7, title:'Leather Biker', brand:'LUMINA', category:'leather', price:199, oldPrice:269, rating:5, reviews:142, img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&auto=format&fit=crop&q=80', badge:'Sale', colors:['#000','#4a2c2c'], sizes:['M','L','XL'] },
  { id:8, title:'Bomber Vintage', brand:'LUMINA', category:'bomber', price:169, oldPrice:209, rating:4, reviews:88, img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80', badge:'Hot', colors:['#2f3640','#8b6b4b'], sizes:['S','M','L','XL'] },
  { id:9, title:'Denim Trucker', brand:'LUMINA', category:'denim', price:129, oldPrice:159, rating:5, reviews:201, img:'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&auto=format&fit=crop&q=80', badge:'New', colors:['#1a237e','#4e342e'], sizes:['M','L'] },
  { id:10, title:'Hooded Down', brand:'LUMINA', category:'hooded', price:239, oldPrice:299, rating:4, reviews:67, img:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&auto=format&fit=crop&q=80', badge:'Sale', colors:['#000','#6d4c41'], sizes:['L','XL','XXL'] },
  { id:11, title:'Winter Expedition', brand:'LUMINA', category:'winter', price:279, oldPrice:349, rating:5, reviews:156, img:'https://images.unsplash.com/photo-1544022617-e1ca4a18e7f3?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1544022617-e1ca4a18e7f3?w=400&auto=format&fit=crop&q=80', badge:'Hot', colors:['#263238','#795548'], sizes:['XL','XXL'] },
  { id:12, title:'Sports Windbreaker', brand:'LUMINA', category:'sports', price:149, oldPrice:189, rating:4, reviews:54, img:'https://images.unsplash.com/photo-1556906781-9a412b0f1fa9?w=400&auto=format&fit=crop', imgHover:'https://images.unsplash.com/photo-1556906781-9a412b0f1fa9?w=400&auto=format&fit=crop&q=80', badge:'New', colors:['#0d47a1','#b71c1c'], sizes:['S','M','L','XL'] }
];

let products = [...baseProducts];
let extendedProducts = [];

// Generate 50+ products by duplicating with variations
function generateExtendedProducts() {
  if (extendedProducts.length > 0) return;
  const brands = ['LUMINA', 'Nova', 'Apex', 'Fusion', 'Pulse'];
  const categories = ['leather', 'bomber', 'denim', 'hooded', 'winter', 'sports'];
  const titles = ['Classic', 'Rider', 'Puffer', 'Parka', 'Tech', 'Biker', 'Vintage', 'Trucker', 'Down', 'Expedition', 'Windbreaker', 'Aviator', 'Racer', 'Tactical', 'Urban'];
  for (let i = 0; i < 55; i++) {
    const base = baseProducts[i % baseProducts.length];
    const id = 100 + i;
    const price = base.price + Math.floor(Math.random() * 30) - 10;
    const oldPrice = price + Math.floor(Math.random() * 40) + 20;
    const brand = brands[i % brands.length];
    const title = titles[i % titles.length] + ' ' + (i % 3 === 0 ? 'Jacket' : '');
    const category = categories[i % categories.length];
    extendedProducts.push({
      ...base,
      id, title, brand, category,
      price, oldPrice,
      rating: 3 + Math.floor(Math.random() * 2),
      reviews: 20 + Math.floor(Math.random() * 200),
      img: `https://images.unsplash.com/photo-${1551028719 + i * 100}?w=400&auto=format&fit=crop`,
      imgHover: `https://images.unsplash.com/photo-${1551028719 + i * 100}?w=400&auto=format&fit=crop&q=80`,
      colors: ['#000', '#333', '#666'],
      sizes: ['S','M','L','XL']
    });
  }
  products = [...baseProducts, ...extendedProducts];
}

// ---------- CART & WISHLIST STATE ----------
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let couponApplied = false;
let currentPage = 1;
const perPage = 12;

// ---------- RENDER HELPERS ----------
function renderProducts(arr, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = arr.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.title}">
        <img src="${p.imgHover}" alt="${p.title} hover">
        <span class="product-badge">${p.badge || 'New'}</span>
      </div>
      <h4>${p.title}</h4>
      <p style="font-size:0.8rem;opacity:0.6;">${p.brand || 'LUMINA'}</p>
      <div class="stars">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)} <span style="color:#999;font-size:0.7rem;">(${p.reviews || 0})</span></div>
      <div class="product-price"><span>$${p.price}</span><span class="old-price">$${p.oldPrice}</span><span class="discount">-${Math.round((1-p.price/p.oldPrice)*100)}%</span></div>
      <div class="color-dots">${p.colors.map(c => `<span class="color-dot" style="background:${c}"></span>`).join('')}</div>
      <div style="font-size:0.75rem;opacity:0.6;">Sizes: ${p.sizes.join(', ')}</div>
      <div class="product-actions">
        <span><i class="far fa-heart" onclick="toggleWishlist(${p.id})" style="color:${wishlist.includes(p.id)?'#ff6b00':'#aaa'}"></i></span>
        <span><i class="fas fa-shopping-bag" onclick="addToCart(${p.id})"></i></span>
        <span><i class="far fa-eye" onclick="quickView(${p.id})"></i></span>
        <span><a href="product.html?id=${p.id}" style="color:#ff6b00;font-size:0.8rem;">View</a></span>
      </div>
    </div>
  `).join('');
}

// ---------- CART FUNCTIONS ----------
function addToCart(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  updateCartUI();
  showToast(`${p.title} added to cart!`);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
  localStorage.setItem('cart', JSON.stringify(cart));
}

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) wishlist.splice(idx, 1);
  else wishlist.push(id);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  document.querySelectorAll('#wishlistCount').forEach(el => el.textContent = wishlist.length);
  showToast(idx > -1 ? 'Removed from wishlist' : 'Added to wishlist');
  // Re-render current view
  if (document.getElementById('shopGrid')) renderShopPage();
  if (document.getElementById('featuredGrid')) renderProducts(products.slice(0, 6), 'featuredGrid');
  if (document.getElementById('wishlistGrid')) renderWishlistPage();
}

function updateWishlistUI() {
  document.querySelectorAll('#wishlistCount').forEach(el => el.textContent = wishlist.length);
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

// ---------- SHOP PAGE ----------
function renderShopPage() {
  const q = document.getElementById('searchInput')?.value?.toLowerCase() || '';
  const cat = document.getElementById('categoryFilter')?.value || 'all';
  const sort = document.getElementById('sortSelect')?.value || 'popular';
  let filtered = products.filter(p => p.title.toLowerCase().includes(q) && (cat === 'all' || p.category === cat));
  if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'high') filtered.sort((a, b) => b.price - a.price);
  const totalPages = Math.ceil(filtered.length / perPage);
  if (currentPage > totalPages) currentPage = totalPages || 1;
  const start = (currentPage - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);
  renderProducts(pageItems, 'shopGrid');
  // Pagination
  const pageNums = document.getElementById('pageNumbers');
  if (pageNums) {
    let html = '';
    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
      html += `<span onclick="goToPage(${i})" style="cursor:pointer;padding:8px 16px;border-radius:30px;background:${i===currentPage?'#ff6b00':'#eee'};color:${i===currentPage?'#fff':'#111'};">${i}</span>`;
    }
    pageNums.innerHTML = html;
  }
}

function goToPage(p) { currentPage = p; renderShopPage(); window.scrollTo({top:0,behavior:'smooth'}); }
function prevPage() { if (currentPage > 1) { currentPage--; renderShopPage(); } }
function nextPage() { currentPage++; renderShopPage(); }
function filterShop() { currentPage = 1; renderShopPage(); }

// ---------- PRODUCT DETAIL ----------
function loadProductDetail(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  document.getElementById('detailMainImg').src = p.img;
  document.getElementById('detailTitle').textContent = p.title;
  document.getElementById('detailStars').textContent = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
  document.getElementById('detailPrice').textContent = `$${p.price}`;
  document.getElementById('detailDesc').textContent = `Premium ${p.category} jacket. High quality materials.`;
  document.getElementById('detailSizes').textContent = p.sizes.join(', ');
  document.getElementById('detailColors').textContent = p.colors.join(', ');
  // Related
  const related = products.filter(pr => pr.category === p.category && pr.id !== p.id).slice(0, 4);
  renderProducts(related, 'relatedGrid');
}

let detailProductId = null;
function addToCartFromDetail() { const id = parseInt(new URLSearchParams(window.location.search).get('id')) || 1; addToCart(id); }
function toggleWishlistFromDetail() { const id = parseInt(new URLSearchParams(window.location.search).get('id')) || 1; toggleWishlist(id); }

// ---------- CART PAGE ----------
function renderCartPage() {
  const container = document.getElementById('cartPageItems');
  if (!container) return;
  if (cart.length === 0) { container.innerHTML = '<p>Your cart is empty.</p>'; return; }
  let html = '';
  let subtotal = 0;
  cart.forEach((item, idx) => {
    const p = products.find(pr => pr.id === item.id);
    if (!p) return;
    subtotal += p.price * item.qty;
    html += `<div class="cart-item" style="display:flex;gap:16px;border-bottom:1px solid #eee;padding:12px 0;">
      <img src="${p.img}" style="width:80px;height:80px;object-fit:cover;border-radius:16px;">
      <div><h4>${p.title}</h4><p>$${p.price}</p>
      <div><button onclick="changeQty(${idx},-1)">-</button> ${item.qty} <button onclick="changeQty(${idx},1)">+</button>
      <button onclick="removeItem(${idx})" style="background:none;border:none;color:#e74c3c;"><i class="fas fa-trash"></i></button></div></div>
    </div>`;
  });
  container.innerHTML = html;
  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 5 : 0;
  let total = subtotal + tax + shipping;
  if (couponApplied) total *= 0.9;
  document.getElementById('cartPageSubtotal').textContent = subtotal.toFixed(2);
  document.getElementById('cartPageTax').textContent = tax.toFixed(2);
  document.getElementById('cartPageShipping').textContent = shipping.toFixed(2);
  document.getElementById('cartPageTotal').textContent = total.toFixed(2);
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty < 1) cart.splice(idx, 1);
  updateCartUI();
  renderCartPage();
}

function removeItem(idx) { cart.splice(idx, 1); updateCartUI(); renderCartPage(); }
function clearCartPage() { cart = []; updateCartUI(); renderCartPage(); showToast('Cart cleared'); }
function applyCouponPage() {
  const code = document.getElementById('couponInputPage')?.value?.trim();
  if (code?.toLowerCase() === 'winter10') { couponApplied = true; renderCartPage(); showToast('Coupon applied!'); }
  else showToast('Invalid coupon');
}

// ---------- WISHLIST PAGE ----------
function renderWishlistPage() {
  const grid = document.getElementById('wishlistGrid');
  if (!grid) return;
  const items = products.filter(p => wishlist.includes(p.id));
  renderProducts(items, 'wishlistGrid');
}

// ---------- CHECKOUT ----------
function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummary');
  if (!container) return;
  let subtotal = 0;
  cart.forEach(item => {
    const p = products.find(pr => pr.id === item.id);
    if (p) subtotal += p.price * item.qty;
  });
  const total = subtotal * 1.1 + (subtotal > 0 ? 5 : 0);
  container.innerHTML = cart.map(item => {
    const p = products.find(pr => pr.id === item.id);
    return p ? `<p>${p.title} x${item.qty} = $${(p.price * item.qty).toFixed(2)}</p>` : '';
  }).join('');
  document.getElementById('checkoutTotal').textContent = total.toFixed(2);
}

// ---------- MOBILE MENU ----------
function toggleMobileMenu() {
  document.getElementById('navLinks')?.classList.toggle('active');
}

// ---------- CATEGORIES, WHY, TESTIMONIALS, BRANDS ----------
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  const cats = ['Leather Jackets','Bomber Jackets','Denim Jackets','Hooded Jackets','Winter Jackets','Sports Jackets'];
  grid.innerHTML = cats.map(c => `<div class="category-card"><i class="fas fa-tshirt"></i><h4>${c}</h4></div>`).join('');
}

function renderWhy() {
  const grid = document.getElementById('whyGrid');
  if (!grid) return;
  const data = ['Free Shipping','Premium Quality','Easy Returns','Secure Payment','24/7 Support'];
  grid.innerHTML = data.map(w => `<div class="why-card"><i class="fas fa-check-circle" style="font-size:2rem;color:#ff6b00"></i><h4>${w}</h4></div>`).join('');
}

function renderTestimonials() {
  const container = document.getElementById('testimonialSlider');
  if (!container) return;
  const t = ['Amazing quality!','Best jacket I own.','Super fast shipping.','Love the design.','Will buy again.'];
  container.innerHTML = t.map(text => `<div style="background:#fff;padding:20px 30px;border-radius:40px;box-shadow:0 8px 20px rgba(0,0,0,0.03);"><i class="fas fa-star" style="color:#f1c40f"></i><i class="fas fa-star" style="color:#f1c40f"></i><i class="fas fa-star" style="color:#f1c40f"></i><i class="fas fa-star" style="color:#f1c40f"></i><i class="fas fa-star" style="color:#f1c40f"></i><p>“${text}”</p></div>`).join('');
}

function renderBrands() {
  const container = document.getElementById('brandSlider');
  if (!container) return;
  const brands = ['nike','zara','hm','thenorthface','adidas'];
  container.innerHTML = brands.map(b => `<img src="https://img.icons8.com/color/96/000000/${b}.png" alt="${b}"/>`).join('');
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  generateExtendedProducts();
  updateCartUI();
  updateWishlistUI();
  // Dark mode toggle via double click on logo
  document.querySelector('.logo')?.addEventListener('dblclick', () => {
    document.body.classList.toggle('dark');
  });
  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(el => {
    el.addEventListener('click', () => el.classList.toggle('active'));
  });
  // Quick view modal (simple)
  window.quickView = function(id) {
    const p = products.find(pr => pr.id === id);
    if (!p) return;
    alert(`Quick View: ${p.title}\nPrice: $${p.price}\nBrand: ${p.brand}\nRating: ${p.rating}★\nSizes: ${p.sizes.join(', ')}`);
  };
});