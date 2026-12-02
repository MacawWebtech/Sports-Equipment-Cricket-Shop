const IN_PAGES = /\/pages\/[^/]*$/.test(location.pathname);
const IMG = p => (IN_PAGES ? '../' : '') + p;
const L = f => f === 'index.html' ? (IN_PAGES ? '../index.html' : 'index.html') : (IN_PAGES ? f : 'pages/' + f);
/* STRYKE Sports — shared interactions and storefront data */
'use strict';

const STORE = {
  cartKey: 'stryke-cart-v1',
  wishKey: 'stryke-wishlist-v1',
  themeKey: 'stryke-theme',
  rtlKey: 'stryke-rtl'
};

const products = [
  {id:1,name:'Velocity Pro English Willow Bat',brand:'SG',category:'Cricket',sport:'Cricket',price:149.99,old:179.99,rating:4.9,tag:'Bestseller',image:IMG('assets/images/products/product-01-velocity-pro-english-willow-bat.jpeg'),desc:'A balanced, match-ready English willow profile built for confident stroke play and a smooth pickup.'},
  {id:2,name:'Cricket Batting Gloves',brand:'MRF',category:'Cricket',sport:'Cricket',price:34.99,old:39.99,rating:4.8,tag:'Top rated',image:IMG('assets/images/products/product-02-match-day-cricket-batting-gloves.jpg'),desc:'Comfortable protection with a secure fit, flexible finger rolls and a grippy palm for long innings.'},
  {id:3,name:'Aero Strike Football',brand:'NIVIA',category:'Football',sport:'Football',price:24.99,old:29.99,rating:4.7,tag:'New',image:IMG('assets/images/products/product-03-aero-strike-football.jpg'),desc:'A durable match ball with a consistent touch for training sessions and weekend fixtures.'},
  {id:4,name:'Court Elite Badminton Racket',brand:'YONEX',category:'Badminton',sport:'Badminton',price:59.99,old:69.99,rating:4.8,tag:'Pro pick',image:IMG('assets/images/products/product-04-court-elite-badminton-racket.jpg'),desc:'Fast handling and responsive feel for players who like to control the rally and attack the net.'},
  {id:5,name:'Power Lift Training Gloves',brand:'STRYKE',category:'Fitness',sport:'Fitness',price:14.99,old:19.99,rating:4.6,tag:'Value pick',image:IMG('assets/images/products/product-05-power-lift-training-gloves.jpg'),desc:'Supportive training gloves with a secure wrist closure and textured grip for gym sessions.'},
  {id:6,name:'Pro Shield Cricket Helmet',brand:'SHREY',category:'Cricket',sport:'Cricket',price:54.99,old:59.99,rating:4.8,tag:'Popular',image:IMG('assets/images/products/product-06-pro-shield-cricket-helmet.jpg'),desc:'A lightweight protective helmet concept with an adjustable fit for confident time at the crease.'},
  {id:7,name:'Club Edition Football Boots',brand:'ADIDAS',category:'Football',sport:'Football',price:74.99,old:89.99,rating:4.7,tag:'Limited',image:IMG('assets/images/products/product-07-club-edition-football-boots.jpg'),desc:'A firm-ground boot silhouette designed for traction, quick cuts and a close-to-ball feel.'},
  {id:8,name:'Carbon Speed Badminton Kit',brand:'YONEX',category:'Badminton',sport:'Badminton',price:39.99,old:49.99,rating:4.5,tag:'Starter set',image:IMG('assets/images/products/product-08-carbon-speed-badminton-kit.jpg'),desc:'A ready-to-play racket kit for new players and regular club practice.'},
  {id:9,name:'Performance Resistance Set',brand:'STRYKE',category:'Fitness',sport:'Fitness',price:19.99,old:24.99,rating:4.6,tag:'Training',image:IMG('assets/images/products/product-09-performance-resistance-set.jpg'),desc:'A versatile resistance set for warmups, mobility and full-body strength sessions.'},
  {id:10,name:'Grade Leather Cricket Ball',brand:'KOOKABURRA',category:'Cricket',sport:'Cricket',price:16.99,old:19.99,rating:4.9,tag:'Match ready',image:IMG('assets/images/products/product-10-match-grade-leather-cricket-ball.jpg'),desc:'A traditional red leather ball concept for net practice and match-day preparation.'},
  {id:11,name:'Court Grip Sports Shoes',brand:'PUMA',category:'Badminton',sport:'Badminton',price:44.99,old:54.99,rating:4.7,tag:'Fresh drop',image:IMG('assets/images/products/product-11-court-grip-sports-shoes.jpg'),desc:'A versatile court shoe profile with a supportive upper and grippy outsole.'},
  {id:12,name:'Squad Training Jersey',brand:'STRYKE',category:'Teamwear',sport:'Cricket',price:12.99,old:16.99,rating:4.8,tag:'Customizable',image:IMG('assets/images/products/product-12-squad-training-jersey.jpg'),desc:'A lightweight team jersey ready for club colors, names and squad numbers.'}
];

const money = value => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', minimumFractionDigits:2, maximumFractionDigits:2}).format(value);
const getCart = () => { try { return JSON.parse(localStorage.getItem(STORE.cartKey) || '[]'); } catch { return []; } };
const saveCart = cart => { localStorage.setItem(STORE.cartKey, JSON.stringify(cart)); updateCartCount(); };
const getWishlist = () => { try { return JSON.parse(localStorage.getItem(STORE.wishKey) || '[]'); } catch { return []; } };
const saveWishlist = list => localStorage.setItem(STORE.wishKey, JSON.stringify(list));

function icon(name) { return `<i data-lucide="${name}" aria-hidden="true"></i>`; }
function renderIcons() { if (window.lucide) window.lucide.createIcons(); }
function currentPage() { return document.body.dataset.page || location.pathname.split('/').pop().replace('.html','') || 'home'; }

function renderHeader() {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;
  const links = [
    ['HOME_DROPDOWN','Home'],['shop.html','Product'],['brands.html','Brands'],['team-orders.html','Team orders'],['about.html','About'],['contact.html','Contact']
  ];
  const page = currentPage();
  const homeItems=[['index.html','Home 1'],['home-2.html','Home 2']];
  const homeActive=page==='home'||page==='home-2';
  const navItem=([href,label])=>href==='HOME_DROPDOWN'
    ? `<div class="nav-dropdown" data-dropdown><button type="button" class="nav-drop-btn ${homeActive?'active':''}" aria-haspopup="true" aria-expanded="false" data-dropdown-toggle>${label} ${icon('chevron-down')}</button><div class="dropdown-menu" role="menu">${homeItems.map(([h,l])=>`<a role="menuitem" href="${L(h)}" class="${(page==='home'&&h==='index.html')||page===h.replace('.html','')?'active':''}">${l}</a>`).join('')}</div></div>`
    : `<a href="${L(href)}" class="${activeFor(href)?'active':''}">${label}</a>`;
  const mobileItem=([href,label])=>href==='HOME_DROPDOWN'
    ? homeItems.map(([h,l])=>`<a href="${L(h)}" class="${(page==='home'&&h==='index.html')||page===h.replace('.html','')?'active':''}">${l}</a>`).join('')
    : `<a href="${L(href)}" class="${activeFor(href)?'active':''}">${label}</a>`;
  const activeFor = href => (page === 'home' && href === 'index.html') || page === href.replace('.html','') || (page === 'product-details' && href === 'shop.html');
  header.innerHTML = `
    <div class="topbar">PLAY HARDER. GEAR UP SMARTER. FREE SHIPPING ON ORDERS OVER $75</div>
    <div class="container header-inner">
      <a class="brand" href="${L('index.html')}" aria-label="STRYKE Sports home"><img class="brand-logo-img logo-on-light" src="${IMG('assets/images/logo/stryke-logo.png')}" alt="STRYKE Sports" width="168" height="41"><img class="brand-logo-img logo-on-dark" src="${IMG('assets/images/logo/stryke-logo-light.png')}" alt="" aria-hidden="true" width="168" height="41"></a>
      <nav class="main-nav" aria-label="Primary navigation">${links.map(navItem).join('')}</nav>
      <div class="nav-tools">
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark and light theme" title="Toggle theme">${icon('sun-moon')}</button>
        <button class="icon-btn" type="button" data-rtl-toggle aria-label="Toggle right-to-left layout" title="Toggle RTL">RTL</button>
        <a class="icon-btn" href="${L('wishlist.html')}" aria-label="Wishlist" title="Wishlist">${icon('heart')}</a>
        <a class="icon-btn" href="${L('cart.html')}" aria-label="Shopping cart" title="Shopping cart">${icon('shopping-bag')}<span class="cart-count" data-cart-count>0</span></a>
        <a class="btn nav-book" href="${L('contact.html')}">Book Now</a>
        <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button>
      </div>
    </div>
    <nav class="mobile-menu" data-mobile-menu aria-label="Mobile navigation">${links.map(mobileItem).join('')}<a class="btn nav-book" href="${L('contact.html')}">Book Now</a><div class="mobile-quick-tools"><button type="button" data-theme-toggle>${icon('sun-moon')} Theme</button><button type="button" data-rtl-toggle>RTL</button></div></nav>`;
}

function renderFooter() {
  const footer = document.querySelector('[data-site-footer]');
  if (!footer) return;
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand"><a class="brand" href="${L('index.html')}"><img class="brand-logo-img" src="${IMG('assets/images/logo/stryke-logo-light.png')}" alt="STRYKE Sports" width="168" height="41"></a><p>Good gear changes the way you play. Find your next edge across cricket, football, badminton and training.</p><div class="kicker">Built for the next play.</div></div>
        <div><div class="footer-title">Explore</div><div class="footer-links"><a href="${L('shop.html')}">Shop all gear</a><a href="${L('home-2.html')}">Cricket store</a><a href="${L('brands.html')}">Our brands</a><a href="${L('team-orders.html')}">Team orders</a><a href="${L('wishlist.html')}">Wishlist</a><a href="${L('about.html')}">Our story</a><a href="${L('blog.html')}">Field notes</a></div></div>
        <div><div class="footer-title">Help desk</div><div class="footer-links"><a href="${L('contact.html')}">Contact us</a><a href="${L('track-order.html')}">Track an order</a><a href="${L('pricing.html')}">Shipping & returns</a><a href="${L('login.html')}">My account</a><a href="${L('cart.html')}">Your cart</a><a href="${L('coming-soon.html')}">Store updates</a></div></div>
        <div><div class="footer-title">Get the playbook</div><p style="color:rgba(255,255,255,.62)">Gear drops, training notes and member-only offers. No noise.</p><form class="newsletter" data-newsletter><input type="email" name="email" placeholder="Your email address" aria-label="Email address" required><button type="submit" aria-label="Subscribe">${icon('arrow-up-right')}</button></form><div class="form-message" data-newsletter-message></div></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} STRYKE Sports. All rights reserved.</span><span>Privacy · Terms · Built to move</span></div>
    </div>`;
}

function updateCartCount() {
  const count = getCart().reduce((sum,item)=>sum+item.qty,0);
  document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=count);
}
function showToast(message) {
  let toast = document.querySelector('.site-toast');
  if (!toast) { toast=document.createElement('div'); toast.className='site-toast'; toast.setAttribute('role','status'); document.body.appendChild(toast); }
  toast.textContent=message; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove('show'),2400);
}
function addToCart(id, qty=1) {
  const product=products.find(p=>p.id===Number(id)); if(!product) return;
  const cart=getCart(); const found=cart.find(item=>item.id===product.id);
  if(found) found.qty+=qty; else cart.push({id:product.id,qty});
  saveCart(cart); showToast(`${product.name} added to your bag`);
}
function toggleWishlist(id, button) {
  const list=getWishlist(); const num=Number(id); const exists=list.includes(num);
  saveWishlist(exists?list.filter(x=>x!==num):[...list,num]);
  if(button){button.classList.toggle('is-active',!exists);button.setAttribute('aria-pressed',String(!exists));}
  showToast(exists?'Removed from wishlist':'Saved to wishlist');
}
function productCard(p) {
  const wished=getWishlist().includes(p.id);
  return `<article class="product-card" data-product-card data-category="${p.category}" data-name="${p.name.toLowerCase()}" data-price="${p.price}">
    <div class="product-image"><a href="${L('product-details.html')}?id=${p.id}" aria-label="View ${p.name}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><span class="product-tag">${p.tag}</span><button class="wishlist-btn ${wished?'is-active':''}" type="button" data-wishlist="${p.id}" aria-label="Add ${p.name} to wishlist" aria-pressed="${wished}">${icon('heart')}</button></div>
    <div class="product-info"><div class="product-brand">${p.brand}</div><h3><a href="${L('product-details.html')}?id=${p.id}">${p.name}</a></h3><div class="product-rating"><span class="stars">★★★★★</span> ${p.rating} · In stock</div><div class="product-bottom"><div><span class="price">${money(p.price)}</span> <span class="old-price">${money(p.old)}</span></div><button class="add-btn" type="button" data-add-cart="${p.id}" aria-label="Add ${p.name} to cart">${icon('plus')}</button></div></div>
  </article>`;
}
function renderCricketPicks(root, list) {
  if (!root || !list.length) return;
  const wished = getWishlist();
  const off = p => Math.max(0, Math.round((1 - p.price / p.old) * 100));
  const detail = p => `${L('product-details.html')}?id=${p.id}`;
  root.innerHTML = list.map((p, i) => `<article class="fan-card${i ? '' : ' is-active'}" data-fan="${i}" tabindex="0" aria-label="${p.name}" aria-expanded="${i === 0}">
    <img class="fan-img" src="${p.image}" alt="" loading="lazy">
    <span class="fan-num">0${i + 1}</span>
    <div class="fan-label"><small>${p.brand}</small><strong>${p.name}</strong></div>
    <button class="wishlist-btn fan-wish ${wished.includes(p.id) ? 'is-active' : ''}" type="button" data-wishlist="${p.id}" aria-label="Add ${p.name} to wishlist" aria-pressed="${wished.includes(p.id)}">${icon('heart')}</button>
    <div class="fan-body"><span class="fan-tag">${p.tag}</span><span class="fan-brand">${p.brand} · ★ ${p.rating}</span><h3><a href="${detail(p)}">${p.name}</a></h3><p>${p.desc}</p>
      <div class="fan-buy"><div class="fan-pricing"><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span><em>${off(p)}% off</em></div>
      <div class="fan-actions"><button class="btn" type="button" data-add-cart="${p.id}">Add to bag</button><a class="btn btn-outline" href="${detail(p)}">Details</a></div></div></div>
  </article>`).join('');
  const cards = [...root.querySelectorAll('.fan-card')];
  const select = i => cards.forEach((c, n) => { c.classList.toggle('is-active', n === i); c.setAttribute('aria-expanded', String(n === i)); });
  cards.forEach((c, i) => {
    c.addEventListener('click', () => select(i));
    c.addEventListener('focus', () => select(i));
    c.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover) and (min-width: 901px)').matches) select(i); });
    c.addEventListener('keydown', e => {
      const k = e.key; let n = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = (i + 1) % cards.length;
      if (k === 'ArrowLeft' || k === 'ArrowUp') n = (i + cards.length - 1) % cards.length;
      if (n !== null && e.target === c) { e.preventDefault(); cards[n].focus(); }
    });
  });
  renderIcons();
}
function renderProductGrid(target, list) { if(target) target.innerHTML=list.map(productCard).join(''); renderIcons(); }

function initShop() {
  const grid=document.querySelector('[data-shop-grid]'); if(!grid) return;
  const count=document.querySelector('[data-results-count]');
  const search=document.querySelector('[data-shop-search]'); const sort=document.querySelector('[data-shop-sort]');
  const filters=[...document.querySelectorAll('[data-category-filter]')];
  const requestedCategory=new URLSearchParams(location.search).get('category');
  if(requestedCategory) filters.forEach(f=>{f.checked=f.value.toLowerCase()===requestedCategory.toLowerCase();});
  function update(){
    const checked=filters.filter(f=>f.checked).map(f=>f.value); const term=(search?.value||'').trim().toLowerCase();
    let list=products.filter(p=>(!checked.length||checked.includes(p.category)) && (`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term)));
    if(sort?.value==='price-low') list.sort((a,b)=>a.price-b.price);
    if(sort?.value==='price-high') list.sort((a,b)=>b.price-a.price);
    if(sort?.value==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
    renderProductGrid(grid,list); if(count) count.textContent=`Showing ${list.length} gear picks`;
    const empty=document.querySelector('[data-shop-empty]'); if(empty) empty.hidden=list.length!==0;
  }
  filters.forEach(f=>f.addEventListener('change',update)); search?.addEventListener('input',update); sort?.addEventListener('change',update); update();
}

function initProductDetail() {
  const root=document.querySelector('[data-product-detail]'); if(!root) return;
  const id=Number(new URLSearchParams(location.search).get('id'))||1; const p=products.find(x=>x.id===id)||products[0];
  root.innerHTML=`<div class="product-detail-image"><img src="${p.image}" alt="${p.name}"></div><div class="product-detail-info"><div class="product-brand">${p.brand} / ${p.category}</div><h1>${p.name}</h1><div class="product-rating"><span class="stars">★★★★★</span> ${p.rating} / 5 · 28 player reviews</div><div class="detail-price">${money(p.price)} <span class="old-price">${money(p.old)}</span></div><p class="detail-copy">${p.desc} Designed for players who want dependable performance from warm-up to final whistle.</p><div class="detail-meta"><div><small>Availability</small><strong>Ready to ship</strong></div><div><small>Delivery</small><strong>3–6 business days</strong></div><div><small>Returns</small><strong>7-day return window</strong></div><div><small>Support</small><strong>Gear specialist help</strong></div></div><div class="qty-row"><div class="qty-control"><button type="button" data-qty-minus aria-label="Decrease quantity">−</button><span data-qty-value>1</span><button type="button" data-qty-plus aria-label="Increase quantity">+</button></div><button class="btn" type="button" data-detail-add="${p.id}">Add to bag ${icon('arrow-up-right')}</button></div><p class="form-note">You will confirm payment at the final step.</p></div>`;
  let qty=1; const qv=root.querySelector('[data-qty-value]');
  root.querySelector('[data-qty-minus]').addEventListener('click',()=>{qty=Math.max(1,qty-1);qv.textContent=qty;});
  root.querySelector('[data-qty-plus]').addEventListener('click',()=>{qty=Math.min(10,qty+1);qv.textContent=qty;});
  root.querySelector('[data-detail-add]').addEventListener('click',()=>addToCart(p.id,qty)); renderIcons();
}

function initCart() {
  const list=document.querySelector('[data-cart-list]'); if(!list) return;
  const summary=document.querySelector('[data-cart-summary]');
  function draw(){
    const cart=getCart();
    if(!cart.length){list.innerHTML=`<div class="empty-state">${icon('shopping-bag')}<h3>Your bag is ready for action.</h3><p class="muted">No gear in here yet. Find your next match-day essential.</p><a class="btn" href="${L('shop.html')}">Explore the shop</a></div>`; if(summary) summary.hidden=true; renderIcons(); return;}
    if(summary) summary.hidden=false;
    list.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return '';return `<article class="cart-item"><img src="${p.image}" alt="${p.name}"><div><div class="product-brand">${p.brand}</div><h3>${p.name}</h3><p>${money(p.price)} · Qty ${item.qty}</p><button class="text-action" type="button" data-remove-item="${p.id}">Remove</button></div><strong>${money(p.price*item.qty)}</strong></article>`;}).join('');
    const subtotal=cart.reduce((s,item)=>s+(products.find(p=>p.id===item.id)?.price||0)*item.qty,0); const shipping=subtotal>=75?0:5.99;
    const subEl=document.querySelector('[data-subtotal]'); const shipEl=document.querySelector('[data-shipping]'); const totalEl=document.querySelector('[data-total]');
    if(subEl)subEl.textContent=money(subtotal);if(shipEl)shipEl.textContent=shipping?money(shipping):'FREE';if(totalEl)totalEl.textContent=money(subtotal+shipping);
    renderIcons();
  }
  list.addEventListener('click',e=>{const b=e.target.closest('[data-remove-item]');if(!b)return;saveCart(getCart().filter(x=>x.id!==Number(b.dataset.removeItem)));draw();showToast('Item removed from your bag');});
  draw();
}

function initWishlistPage(){
  const grid=document.querySelector('[data-wishlist-grid]'); if(!grid)return;
  const list=getWishlist(); const selected=products.filter(p=>list.includes(p.id));
  if(!selected.length){grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1">${icon('heart')}<h3>Your wishlist is waiting.</h3><p class="muted">Save gear with the heart icon and it will show up here.</p><a class="btn" href="${L('shop.html')}">Explore gear</a></div>`;} else renderProductGrid(grid,selected);
  renderIcons();
}

function initCheckout() {
  const summary=document.querySelector('[data-checkout-summary]'); if(!summary)return;
  const cart=getCart(); const subtotal=cart.reduce((s,item)=>s+(products.find(p=>p.id===item.id)?.price||0)*item.qty,0); const shipping=subtotal>=75||subtotal===0?0:5.99;
  summary.innerHTML=`<div class="summary-row"><span>Items (${cart.reduce((s,i)=>s+i.qty,0)})</span><strong>${money(subtotal)}</strong></div><div class="summary-row"><span>Shipping</span><strong>${shipping?money(shipping):'FREE'}</strong></div><div class="summary-row total"><span>Total due</span><strong>${money(subtotal+shipping)}</strong></div>`;
  const form=document.querySelector('[data-checkout-form]'); form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const msg=document.querySelector('[data-checkout-message]');msg.textContent='Thank you! Your order details have been received. We will confirm your order by email shortly.';msg.classList.add('show');});
}

function initForms() {
  document.querySelectorAll('[data-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const pass=form.querySelector('#reg-password');const confirm=form.querySelector('#reg-confirm');if(pass&&confirm&&pass.value!==confirm.value){confirm.setCustomValidity('Passwords do not match.');confirm.reportValidity();confirm.addEventListener('input',()=>confirm.setCustomValidity(''),{once:true});return;}const msg=form.querySelector('.form-message')||form.parentElement.querySelector('.form-message');if(msg){msg.textContent=form.dataset.success||'Thanks! Your details have been received.';msg.classList.add('show');}form.reset();}));
  document.querySelectorAll('[data-newsletter]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const msg=form.parentElement.querySelector('[data-newsletter-message]');if(msg){msg.textContent='You’re on the list. Watch your inbox for the next drop.';msg.classList.add('show');}form.reset();}));
}

function initHomeGrids(){
  const featured=document.querySelector('[data-featured-grid]'); if(featured) renderProductGrid(featured, products.slice(0,4));
  const cricket=document.querySelector('[data-cricket-grid]'); if(cricket) renderCricketPicks(cricket, products.filter(p=>p.category==='Cricket').slice(0,4));
}
function initTracking(){
  const form=document.querySelector('[data-track-form]'); if(!form)return;
  form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const msg=document.querySelector('[data-track-message]');msg.textContent='We could not find a shipment for those details yet. Please check your order reference and email, or contact our support team.';msg.classList.add('show');});
}
function initBlogSearch(){const input=document.querySelector('[data-blog-search]');const cards=[...document.querySelectorAll('[data-blog-card]')];if(!input||!cards.length)return;input.addEventListener('input',()=>{const q=input.value.toLowerCase();cards.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));});}
function initThemeAndLayout(){
  let saved=null,rtlSaved=null;try{saved=localStorage.getItem(STORE.themeKey);rtlSaved=localStorage.getItem(STORE.rtlKey);}catch{} const prefersDark=window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme=saved||(prefersDark?'dark':'light');
  document.documentElement.dir=rtlSaved==='true'?'rtl':'ltr';
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-theme-toggle]')){const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem(STORE.themeKey,next);}catch{}}
    if(e.target.closest('[data-rtl-toggle]')){const rtl=document.documentElement.dir!=='rtl';document.documentElement.dir=rtl?'rtl':'ltr';try{localStorage.setItem(STORE.rtlKey,String(rtl));}catch{}showToast(rtl?'RTL layout enabled':'LTR layout enabled');}
    const dd=e.target.closest('[data-dropdown-toggle]');
    document.querySelectorAll('[data-dropdown].open').forEach(d=>{if(!dd||d!==dd.parentElement){d.classList.remove('open');d.querySelector('[data-dropdown-toggle]').setAttribute('aria-expanded','false');}});
    if(dd){const o=dd.parentElement.classList.toggle('open');dd.setAttribute('aria-expanded',String(o));}
    const add=e.target.closest('[data-add-cart]');if(add)addToCart(add.dataset.addCart);
    const wish=e.target.closest('[data-wishlist]');if(wish)toggleWishlist(wish.dataset.wishlist,wish);
    const menu=e.target.closest('[data-menu-toggle]');if(menu){const nav=document.querySelector('[data-mobile-menu]');const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.innerHTML=icon(open?'x':'menu');renderIcons();}
  });
}

document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('[data-dropdown].open').forEach(d=>{d.classList.remove('open');d.querySelector('[data-dropdown-toggle]').setAttribute('aria-expanded','false');});});
function init(){renderHeader();renderFooter();initThemeAndLayout();updateCartCount();initShop();initProductDetail();initCart();initWishlistPage();initCheckout();initForms();initTracking();initBlogSearch();initHomeGrids();renderIcons();}
document.addEventListener('DOMContentLoaded',init);

/* ==========================================================================
   MOTION LAYER — scroll reveals, header depth, progress hairline, micro-feedback.
   Skipped entirely when the visitor prefers reduced motion.
   ========================================================================== */
(function () {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const root = document.documentElement;
  root.classList.add('motion-ready');

  // Single elements, and groups whose children stagger (max 5 steps × 70ms)
  const SINGLE = ['.section-head', '.feature-panel', '.cta-inner', '.stat-row', '.h2-stats', '.faq-list', '.coverage-wrap', '.form-card', '.auth-wrap', '.cart-summary', '.cart-item', '.empty-state', '.story-image', '.cross-stats', '.kit-row', '.price-card', '.product-detail-image', '.product-detail-info'];
  const GROUPS = ['.category-grid', '.product-grid', '.benefit-grid', '.blog-grid', '.brand-strip', '.role-grid', '.story-grid', '.voices', '.cross', '.cart-layout', '.pricing-grid'];
  const DYNAMIC = '[data-shop-grid],[data-featured-grid],[data-cricket-grid],[data-wishlist-grid]';

  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      // anything already scrolled past (anchor jumps, fast scrolling) is shown instantly
      if (!en.isIntersecting && en.boundingClientRect.top >= 0) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
      // clear the stagger delay once played so later hover/re-render isn't delayed
      setTimeout(() => en.target.style.removeProperty('--d'), 1200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;

  function tag(el, i, kind) {
    if (el.hasAttribute('data-reveal') || el.closest('.hero, .h2-hero, .page-hero')) return;
    el.setAttribute('data-reveal', kind || 'up');
    el.style.setProperty('--d', Math.min(i, 5) * 70 + 'ms');
    if (io) io.observe(el); else el.classList.add('is-in');
  }
  function scan(scope) {
    scope.querySelectorAll(SINGLE.join(',')).forEach((el) => tag(el, 0));
    scope.querySelectorAll(GROUPS.join(',')).forEach((g) => [...g.children].forEach((c, i) => tag(c, i)));
    scope.querySelectorAll('.feature-image').forEach((el) => tag(el, 0, 'scale'));
  }

  function start() {
    scan(document);
    // Cards rendered by JS (shop filters, home grids, wishlist) — animate each new batch
    document.querySelectorAll(DYNAMIC).forEach((grid) => {
      new MutationObserver(() => [...grid.children].forEach((c, i) => tag(c, i))).observe(grid, { childList: true });
      [...grid.children].forEach((c, i) => tag(c, i));
    });
    const cart = document.querySelector('[data-cart-list]');
    if (cart) new MutationObserver(() => [...cart.children].forEach((c, i) => tag(c, i))).observe(cart, { childList: true });
  }

  // Header depth + scroll progress (one rAF-throttled scroll listener)
  let bar, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      document.querySelector('.site-header')?.classList.toggle('is-stuck', y > 8);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      ticking = false;
    });
  }

  // Micro-feedback on clicks
  function flash(el, cls, ms) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-wishlist]'); if (w) flash(w, 'pop', 500);
    const a = e.target.closest('[data-add-cart],[data-detail-add]');
    if (a) { if (a.classList.contains('add-btn')) flash(a, 'added', 500); setTimeout(() => flash(document.querySelector('.cart-count'), 'bump', 500), 40); }
    const t = e.target.closest('[data-theme-toggle]');
    if (t) { flash(t, 'spin', 520); root.classList.add('theme-fading'); setTimeout(() => root.classList.remove('theme-fading'), 450); }
  });

  document.addEventListener('DOMContentLoaded', () => {
    bar = document.createElement('div'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    // run after init() has rendered header/footer and grids
    setTimeout(start, 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  });
})();
