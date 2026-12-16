// KALOSTHENOS concept store — shared UI (region, header, cart, product cards)
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);

let region = REGIONS[params.get('region')] || REGIONS[localStorage.getItem('ks-region')] || REGIONS.AE;
if (REGIONS[params.get('region')]) localStorage.setItem('ks-region', params.get('region'));
let cart =JSON.parse(localStorage.getItem('ks-cart') || '[]');
const price = p => region.fmt(region.code === 'AE' ? p.aed : p.inr);
const amount = p => (region.code === 'AE' ? p.aed : p.inr);

function header() {
  return `
  <div class="announce">
    <div class="announce__track">
      <span data-ae>Free next-day delivery across the UAE over AED 200</span><span data-in>Free shipping across India over ₹2,999 · Cash on delivery available</span>
      <span class="dot">•</span>
      <span data-ae>Split into 4 interest-free payments with Tabby or Tamara</span><span data-in>Pay with UPI, cards or 3 interest-free EMIs</span>
      <span class="dot">•</span>
      <span>30-day easy exchanges on size</span>
    </div>
  </div>
  <header class="hdr">
    <nav class="hdr__nav">
      <a href="shop.html?cat=women">Women</a>
      <a href="shop.html?cat=men">Men</a>
      <a href="shop.html?act=Train">Train</a>
      <a href="shop.html?act=Run">Run</a>
      <a href="shop.html?act=Lounge">Lounge</a>
    </nav>
    <a class="logo" href="index.html" aria-label="KALOSTHENOS home">
      <svg viewBox="0 0 40 40" class="logo__mark" aria-hidden="true"><path d="M8 4h5v14l12-14h6L18.5 18.5 32 36h-6.4L15 21.6 13 24v12H8z" fill="currentColor"/><rect x="4" y="37" width="32" height="1.6" fill="currentColor"/><rect x="4" y="1.4" width="32" height="1.6" fill="currentColor"/></svg>
      <span>KALOSTHENOS</span>
    </a>
    <div class="hdr__tools">
      <button class="region" id="regionBtn" aria-haspopup="true">
        <span class="region__flag region__flag--${region.code}"></span><span class="region__lbl">${region.label} · </span>${region.cur}
        <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
      </button>
      <div class="region__menu" id="regionMenu">
        <p>Shipping to</p>
        <button data-r="AE"><span class="region__flag region__flag--AE"></span>United Arab Emirates <em>AED</em></button>
        <button data-r="IN"><span class="region__flag region__flag--IN"></span>India <em>INR ₹</em></button>
      </div>
      <a class="icon" href="#" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></a>
      <a class="icon" href="#" aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.6 4.2-5.4 7.5-5.4s6.2 1.8 7.5 5.4"/></svg></a>
      <button class="icon bag" id="bagBtn" aria-label="Bag"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg><b id="bagCount">0</b></button>
    </div>
  </header>`;
}

function footer() {
  return `
  <section class="news">
    <div>
      <p class="eyebrow">The Inner Circle</p>
      <h3>First access to drops.<br>10% off your first order.</h3>
    </div>
    <form onsubmit="event.preventDefault(); this.querySelector('button').textContent='You’re in ✓'">
      <input type="email" placeholder="Email address" aria-label="Email">
      <button>Join</button>
      <small data-ae>Or get drop alerts on WhatsApp · +971</small><small data-in>Or get drop alerts on WhatsApp · +91</small>
    </form>
  </section>
  <footer class="ftr">
    <div class="ftr__brand">
      <div class="logo logo--lg"><span>KALOSTHENOS</span></div>
      <p>καλός + σθένος — beauty and strength. Performance wear designed in Dubai for the Gulf heat and the Indian monsoon.</p>
    </div>
    <div><h4>Shop</h4><a href="shop.html?cat=women">Women</a><a href="shop.html?cat=men">Men</a><a href="shop.html?act=Train">Train</a><a href="shop.html?act=Run">Run</a><a href="shop.html?act=Lounge">Lounge</a></div>
    <div><h4>Help</h4><a href="#">Size &amp; fit finder</a><a href="#">Shipping</a><a href="#">Exchanges &amp; returns</a><a href="#">Track order</a><a href="#">FAQ</a></div>
    <div><h4>Brand</h4><a href="#">Our story</a><a href="#">Fabric lab</a><a href="#">Journal</a><a href="#">Stores &amp; pop-ups</a><a href="#">Contact</a></div>
    <div class="ftr__pay">
      <h4>We accept</h4>
      <div class="pays" data-ae><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>Tabby</span><span>Tamara</span><span>COD</span></div>
      <div class="pays" data-in><span>UPI</span><span>RuPay</span><span>Visa</span><span>Mastercard</span><span>Net banking</span><span>COD</span></div>
    </div>
  </footer>
  <div class="legal"><span>© 2027 KALOSTHENOS</span><span data-ae>Prices include 5% VAT</span><span data-in>Prices inclusive of GST</span><span>Concept demo by House of Blacksheep — not a live store</span></div>

  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Your bag">
    <div class="drawer__hd"><h3>Your bag</h3><button id="closeBag" aria-label="Close">✕</button></div>
    <div class="ship" id="ship"></div>
    <div class="drawer__items" id="items"></div>
    <div class="drawer__ft">
      <div class="row"><span>Subtotal</span><b id="subtotal"></b></div>
      <p class="muted" data-ae>Or 4 payments with Tabby / Tamara. VAT included.</p>
      <p class="muted" data-in>UPI, cards, EMI or COD at checkout. GST included.</p>
      <button class="btn btn--full">Checkout securely</button>
    </div>
  </aside>`;
}

function card(p, i = 0) {
  return `
  <a class="card" href="product.html?id=${p.id}" style="--d:${i * 60}ms">
    <div class="card__img">
      ${p.tag ? `<span class="badge">${p.tag}</span>` : ''}
      <img src="${IMG(p.img, 700, 900)}" alt="${p.name}" loading="lazy">
      <button class="quick" onclick="event.preventDefault(); addToCart('${p.id}','M')">Quick add +</button>
    </div>
    <div class="card__meta">
      <div><h4>${p.name}</h4><p class="muted">${p.act} · ${p.cat === 'women' ? 'Women' : 'Men'}</p></div>
      <b class="price">${price(p)}</b>
    </div>
    <div class="swatches">${p.colors.map(c => `<i style="background:${c}"></i>`).join('')}<span>${p.colors.length} colours</span></div>
  </a>`;
}

function setRegion(code) {
  region = REGIONS[code];
  localStorage.setItem('ks-region', code);
  params.delete('region');
  location.href = location.pathname + (params.toString() ? '?' + params : '');
}

function addToCart(id, size) {
  const hit = cart.find(x => x.id === id && x.size === size);
  hit ? hit.qty++ : cart.push({ id, size, qty: 1 });
  saveCart(); openBag();
}
function saveCart() { localStorage.setItem('ks-cart', JSON.stringify(cart)); renderCart(); }
function openBag() { document.body.classList.add('bag-open'); }
function closeBag() { document.body.classList.remove('bag-open'); }

function renderCart() {
  const n = cart.reduce((a, x) => a + x.qty, 0);
  $('#bagCount').textContent = n;
  $('#bagCount').style.display = n ? '' : 'none';
  const total = cart.reduce((a, x) => a + amount(PRODUCTS.find(p => p.id === x.id)) * x.qty, 0);
  const left = Math.max(0, region.free - total);
  $('#ship').innerHTML = `<p>${left ? `You're <b>${region.fmt(left)}</b> away from free ${region.code === 'AE' ? 'next-day delivery' : 'shipping'}` : `<b>Free ${region.code === 'AE' ? 'next-day delivery' : 'shipping'} unlocked ✓</b>`}</p><div class="bar"><i style="width:${Math.min(100, total / region.free * 100)}%"></i></div>`;
  $('#items').innerHTML = cart.length ? cart.map((x, i) => {
    const p = PRODUCTS.find(q => q.id === x.id);
    return `<div class="line"><img src="${IMG(p.img, 200, 260)}" alt=""><div><h5>${p.name}</h5><p class="muted">Size ${x.size}</p>
      <div class="qty"><button onclick="chg(${i},-1)">−</button><span>${x.qty}</span><button onclick="chg(${i},1)">+</button></div></div><b>${region.fmt(amount(p) * x.qty)}</b></div>`;
  }).join('') : `<p class="empty">Your bag is empty.</p>`;
  $('#subtotal').textContent = region.fmt(total);
}
function chg(i, d) { cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); saveCart(); }

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('r-' + region.code);
  if (params.get('shot')) document.documentElement.classList.add('static');
  $('#site-header').innerHTML = header();
  $('#site-footer').innerHTML = footer();
  $('#regionBtn').onclick = e => { e.stopPropagation(); $('#regionMenu').classList.toggle('open'); };
  document.addEventListener('click', () => $('#regionMenu').classList.remove('open'));
  $$('#regionMenu [data-r]').forEach(b => b.onclick = () => setRegion(b.dataset.r));
  $('#bagBtn').onclick = openBag; $('#closeBag').onclick = closeBag; $('#scrim').onclick = closeBag;
  renderCart();
  if (window.page) window.page();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .12 });
  $$('.reveal, .card').forEach(el => io.observe(el));
  if (params.get('bag')) { if (!cart.length) { cart = [{ id: 'aura-legging', size: 'S', qty: 1 }, { id: 'flow-bra', size: 'S', qty: 1 }]; saveCart(); } openBag(); }
});
