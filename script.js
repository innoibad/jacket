// LUMINA demo store. Everything is kept in this browser; no order is really placed.
const U = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
// low/high: the temperatures (in °C) each jacket is comfortable in
const P = [
  [1,'Black biker','leather','Men',24500,8,18,'1551028719-00167b16eac5','Full-grain leather with a belted hem and heavy zips. Stiff on day one, yours by month two.'],
  [2,'Rust bomber','bomber','Men',9800,15,24,'1591047139829-d91aecb6caea','A light shell with ribbed cuffs and one arm pocket. For evenings when a shirt is not quite enough.'],
  [3,'Olive field jacket','field','Women',13900,8,17,'1544022613-e87ca75a784a','Four big pockets, a soft lined collar and room for a jumper underneath.'],
  [4,'Quilted night bomber','bomber','Men',14800,5,14,'1548126032-079a0fb0099d','Padded and quilted, with sleeve zips. Wear it over a hoodie.'],
  [5,'Fleece-collar denim','denim','Women',12400,7,15,'1543076447-215ad9ba6923','Washed denim with a thick fleece collar that turns up against the wind.'],
  [6,'Raw indigo trucker','denim','Men',11900,12,20,'1611312449408-fcece27cdbb7','Unwashed indigo denim with a cord collar. It fades where you move.'],
  [7,'Mountain shearling','leather','Women',32500,-5,7,'1608063615781-e2ef8c73d114','Suede outside, deep fleece inside. The one to pack for Murree.'],
  [8,'Long black puffer','puffer','Men',21900,-5,6,'1605908502724-9093a79a1b39','High collar, deep hood and thick fill. Cut long enough to sit down in the cold.'],
  [9,'Tan biker','leather','Men',26500,9,18,'1487222477894-8943e31ef7b2','The biker cut in soft brown leather, a little looser in the shoulder.'],
  [10,'Camel wrap coat','coat','Women',19800,4,13,'1539533018447-63fcce2678e3','A long wool-blend coat that ties at the waist. No buttons to lose.'],
  [11,'Taupe overcoat','coat','Men',22400,3,12,'1619603364904-c0498317e145','Three buttons, straight cut, knee length. Works over a suit or a roll-neck.'],
  [12,'Canvas work jacket','field','Men',12900,9,18,'1525457136159-8878648a7ad0','Tough cotton canvas with a hood you can layer under. Gets better with dirt.'],
  [13,'Faded blue denim','denim','Men',8900,16,24,'1516257984-b1b4d707412e','The easy one. Soft from the first wear and light enough for spring.'],
  [14,'Two-tone zip jacket','field','Men',14200,10,18,'1507680434567-5739c80be1ac','Dark body, tan shoulders and a soft lining that shows at the cuff.'],
  [15,'Oxblood zip coat','coat','Women',20900,2,11,'1483985988355-763728e1935b','A deep red wool-blend coat with a high collar and side zip.'],
  [16,'Camel overcoat','coat','Men',21500,6,14,'1553143820-6bb68bc34679','Long, light and unlined at the front. Good with jeans.']
].map(([id,name,kind,fit,price,low,high,img,text]) => ({id,name,kind,fit,price,low,high,img,text}));
const KIND = {leather:'Leather',bomber:'Bombers',denim:'Denim',field:'Field jackets',puffer:'Puffers',coat:'Coats'};
const SIZES = ['S','M','L','XL'];
const $ = s => document.querySelector(s), rs = n => 'Rs ' + n.toLocaleString('en-PK');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('lumina_' + k)) ?? d } catch { return d } };
const put = (k, v) => { try { localStorage.setItem('lumina_' + k, JSON.stringify(v)) } catch {} };
const byId = id => P.find(p => p.id === +id);
let cart = get('cart', []).filter(l => byId(l.id)), saved = get('saved', []), orders = get('orders', []);
const main = $('main');

function counts() {
  $('#cartCount').textContent = cart.reduce((s, l) => s + l.qty, 0) || '';
  $('#savedCount').textContent = saved.length || '';
}
let tt;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600) }
const card = p => `<article class="card"><a href="product.html?id=${p.id}"><div class="pic"><img loading="lazy" src="${U(p.img)}" width="700" height="875" alt="${p.name}"></div>
  <div class="row"><h3>${p.name}</h3><span>${rs(p.price)}</span></div><p class="muted">${p.fit}, ${p.low}° to ${p.high}°</p></a>
  <button class="save" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9a4.2 4.2 0 0 1 8-2 4.2 4.2 0 0 1 8 2c0 6-8 11-8 11z"/></svg></button></article>`;
const empty = (h, t, link = 'shop.html', label = 'See all jackets') => `<div class="empty"><h2>${h}</h2><p>${t}</p><a class="btn" href="${link}">${label}</a></div>`;
const total = () => { const sub = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0), ship = !sub || sub >= 15000 ? 0 : 300; return { sub, ship, all: sub + ship } };
const sums = () => { const t = total(); return `<div><span>Jackets</span><span>${rs(t.sub)}</span></div><div><span>Delivery</span><span>${t.ship ? rs(t.ship) : 'Free'}</span></div><div class="tot"><span>Total</span><span>${rs(t.all)}</span></div>` };

const pages = {
  home() {
    const out = $('#deg'), range = $('#temp'), box = $('#match'); let shown;
    const pick = t => [...P].sort((a, b) => Math.abs((a.low + a.high) / 2 - t) - Math.abs((b.low + b.high) / 2 - t))[0];
    const show = () => {
      const t = +range.value, p = pick(t); out.textContent = t + '°';
      document.querySelectorAll('[data-city]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.city === t));
      if (p === shown) return; shown = p;
      const old = box.querySelector('img:last-of-type'), img = new Image(); img.alt = p.name; img.src = U(p.img, 900);
      box.innerHTML = `<a href="product.html?id=${p.id}"><strong>${p.name}</strong>${rs(p.price)}. Good from ${p.low}° to ${p.high}°</a>`;
      if (old) box.prepend(old); // keep the last photo until the new one is ready
      img.onload = () => { if (shown !== p) return; img.className = 'in'; box.querySelectorAll('img').forEach(i => i !== old && i.remove()); box.insertBefore(img, box.querySelector('a')); setTimeout(() => old?.remove(), 500) };
    };
    range.oninput = show;
    document.querySelectorAll('[data-city]').forEach(b => b.onclick = () => { range.value = b.dataset.city; show() });
    show();
    $('#picks').innerHTML = [1, 7, 6, 10, 12, 8, 3, 9].map(i => card(byId(i))).join('');
  },
  shop() {
    const q = new URLSearchParams(location.search), f = $('#filters');
    f.kind.innerHTML = '<option value="">All types</option>' + Object.entries(KIND).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    f.kind.value = KIND[q.get('kind')] ? q.get('kind') : '';
    const draw = () => {
      const t = f.q.value.trim().toLowerCase(), l = P.filter(p => (!f.kind.value || p.kind === f.kind.value) && (!f.fit.value || p.fit === f.fit.value) && (!t || (p.name + p.text + p.kind).toLowerCase().includes(t)));
      if (f.sort.value) l.sort({ low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, warm: (a, b) => a.low - b.low }[f.sort.value]);
      $('#n').textContent = l.length === 1 ? '1 jacket' : l.length + ' jackets';
      $('#list').innerHTML = l.map(card).join(''); $('#none').hidden = !!l.length;
    };
    f.oninput = draw; f.onsubmit = e => e.preventDefault(); $('#clear').onclick = () => { f.reset(); f.kind.value = ''; draw() }; draw();
  },
  product() {
    const p = byId(new URLSearchParams(location.search).get('id') || 1);
    if (!p) return main.innerHTML = `<div class="wrap section">${empty('We could not find that jacket', 'The link may be old. Every jacket we have is in the shop.')}</div>`;
    document.title = p.name + ' | LUMINA'; const x = t => (t + 5) / 30 * 100;
    $('#p').innerHTML = `<img src="${U(p.img, 1200)}" width="1200" height="1500" alt="${p.name}"><form class="buy"><div><a class="muted" href="shop.html?kind=${p.kind}">${KIND[p.kind]}</a><h1 style="font-size:clamp(2.1rem,4vw,3.4rem);margin-top:.4rem">${p.name}</h1></div><p class="price">${rs(p.price)}</p><p>${p.text}</p>
      <div><strong>Comfortable from ${p.low}° to ${p.high}°</strong><div class="warm"><i style="left:${x(p.low)}%;width:${x(p.high) - x(p.low)}%"></i></div><div class="ends muted"><span>-5°</span><span>25°</span></div></div>
      <fieldset class="sizes"><legend>Size (${p.fit.toLowerCase()})</legend>${SIZES.map(s => `<label><input type="radio" name="size" value="${s}" ${s === 'M' ? 'checked' : ''}><span>${s}</span></label>`).join('')}</fieldset>
      <button class="btn hot">Add to bag</button><button type="button" class="btn line" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}" data-text>${saved.includes(p.id) ? 'Saved' : 'Save for later'}</button>
      <p class="muted">Delivery is free above Rs 15,000. Pay cash when it arrives.</p></form>`;
    $('#p form').onsubmit = e => { e.preventDefault(); const size = e.target.size.value, l = cart.find(l => l.id === p.id && l.size === size); l ? l.qty++ : cart.push({ id: p.id, size, qty: 1 }); put('cart', cart); counts(); toast(`${p.name}, size ${size}, is in your bag`) };
    $('#more').innerHTML = P.filter(q => q !== p).sort((a, b) => (b.kind === p.kind) - (a.kind === p.kind) || Math.abs(a.low - p.low) - Math.abs(b.low - p.low)).slice(0, 4).map(card).join('');
  },
  cart() {
    const draw = () => { put('cart', cart); counts();
      $('#bag').innerHTML = !cart.length ? empty('Your bag is empty', 'Pick a jacket and it will wait for you here.') : `<div class="two"><div>${cart.map((l, i) => { const p = byId(l.id); return `<div class="item"><a href="product.html?id=${p.id}"><img src="${U(p.img, 300)}" alt="${p.name}"></a><div><h3>${p.name}</h3><p class="muted">Size ${l.size}</p><div class="qty"><button data-d="-1" data-i="${i}" aria-label="One less">−</button><output>${l.qty}</output><button data-d="1" data-i="${i}" aria-label="One more">+</button></div><button class="textbtn" data-x="${i}">Remove</button></div><strong>${rs(p.price * l.qty)}</strong></div>` }).join('')}</div><aside class="sum"><h2 style="font-size:1.4rem">Your order</h2>${sums()}<a class="btn hot" href="checkout.html">Go to checkout</a></aside></div>` };
    $('#bag').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x) cart.splice(b.dataset.x, 1); else if (b.dataset.d) { const l = cart[b.dataset.i]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(b.dataset.i, 1) } draw() }; draw();
  },
  checkout() {
    if (!cart.length) return $('#co').innerHTML = empty('There is nothing to check out', 'Add a jacket to your bag first.');
    const u = get('user', {}); $('#sum').innerHTML = cart.map(l => `<div><span>${byId(l.id).name}, ${l.size} × ${l.qty}</span><span>${rs(byId(l.id).price * l.qty)}</span></div>`).join('') + sums();
    const f = $('#order'); f.name.value = u.name || '';
    f.onsubmit = e => { e.preventDefault(); const o = { no: 'LM-' + String(Date.now()).slice(-6), date: new Date().toISOString(), city: f.city.value, lines: cart, total: total().all }; orders.unshift(o); put('orders', orders); cart = []; put('cart', cart); counts();
      $('#co').innerHTML = empty(`Order ${o.no} is saved`, 'This is a demo store, so nothing will be charged or delivered. You can see the order in your order list.', 'orders.html', 'See my orders'); scrollTo(0, 0) };
  },
  wishlist() { const draw = () => $('#saved').innerHTML = saved.length ? `<div class="grid">${saved.map(byId).filter(Boolean).map(card).join('')}</div>` : empty('Nothing saved yet', 'Tap the heart on any jacket to keep it here.'); draw(); addEventListener('saved', draw) },
  orders() { $('#orders').innerHTML = orders.length ? orders.map(o => `<article class="order"><h3>${esc(o.no)}</h3><p class="muted">${new Date(o.date).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}, ${esc(o.city)}</p><p>${o.lines.map(l => `${byId(l.id)?.name}, ${esc(l.size)} × ${l.qty}`).join('<br>')}</p><strong>${rs(o.total)}</strong></article>`).join('') : empty('No orders yet', 'When you check out, your orders are listed here.') },
  profile() { const u = get('user', null); $('#me').innerHTML = u ? `<h1>Hello, ${esc(u.name)}</h1><p>You have ${orders.length} ${orders.length === 1 ? 'order' : 'orders'} and ${saved.length} saved ${saved.length === 1 ? 'jacket' : 'jackets'}.</p><p style="display:flex;gap:.7rem;flex-wrap:wrap"><a class="btn" href="orders.html">My orders</a><a class="btn line" href="wishlist.html">Saved jackets</a></p><button class="textbtn" id="out" style="justify-self:start">Sign out</button>` : empty('You are not signed in', 'Sign in to see your orders and saved jackets in one place.', 'login.html', 'Sign in'); if (u) $('#out').onclick = () => { localStorage.removeItem('lumina_user'); location.reload() } },
  login() { $('#login').onsubmit = e => { e.preventDefault(); put('user', { name: e.target.name.value.trim() }); location.href = 'profile.html' } }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-save]'); if (!b) return; const id = +b.dataset.save, on = !saved.includes(id); saved = on ? [...saved, id] : saved.filter(i => i !== id); put('saved', saved); b.setAttribute('aria-pressed', on); if ('text' in b.dataset) b.textContent = on ? 'Saved' : 'Save for later'; counts(); toast(on ? 'Saved for later' : 'Removed from saved'); dispatchEvent(new Event('saved')) });
$('#menu').onclick = e => { const o = $('header nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); e.currentTarget.textContent = o ? 'Close' : 'Menu' };
counts(); pages[document.body.dataset.page]?.();
