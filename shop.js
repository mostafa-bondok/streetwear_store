/* =========================================================
   STREETWEAR STORE — shop.js
   كل المنتجات في مكان واحد (CATALOG) وكل الصفحات بتتبني منه.
   لتعديل المنتجات/الأسعار/رقم الواتساب عدّل أول الملف بس.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- إعدادات المتجر (عدّلها بحسب بياناتك) ---------- */
  const STORE = {
    name: 'STREETWEAR STORE',
    currency: 'EGP',
    whatsapp: '201000000000',                         // رقم واتساب (بصيغة دولية بدون +)
    instagram: 'https://instagram.com/yourusername',
    facebook: 'https://facebook.com/yourusername'
  };

  const SIZES = {
    adult: ['S', 'M', 'L', 'XL', 'XXL'],
    kids: ['4Y', '6Y', '8Y', '10Y', '12Y']
  };

  const COLLECTIONS = {
    men:   { label: 'Men',   blurb: 'Layers, essentials and fits that go with everything.', cats: [['tshirts', 'T-Shirts'], ['hoodies', 'Hoodies'], ['jackets', 'Jackets'], ['pants', 'Pants']] },
    women: { label: 'Women', blurb: 'Easy pieces with a street edge.',                       cats: [['tops', 'Tops'], ['dresses', 'Dresses'], ['jackets', 'Jackets'], ['pants', 'Pants']] },
    kids:  { label: 'Kids',  blurb: 'Comfy, tough and ready to play.',                       cats: [['tshirts', 'T-Shirts'], ['jackets', 'Jackets'], ['pants', 'Pants']] }
  };

  const GARMENT = { tshirts: 'tshirt', tops: 'top', hoodies: 'hoodie', jackets: 'jacket', pants: 'pants', dresses: 'dress' };

  // [القسم، الفئة، الاسم، السعر، السعر قبل الخصم (أو 0)، اللون، علامة: new | hot | '']
  // الأسماء والأسعار هنا أمثلة — بدّلها بمنتجاتك الحقيقية.
  const CATALOG = [
    ['men', 'tshirts', 'Oversized Tee', 350, 0, '#1b1214', 'new'],
    ['men', 'tshirts', 'Boxy Graphic Tee', 320, 399, '#7a1520', ''],
    ['men', 'tshirts', 'Essential Tee', 280, 0, '#e9dfd2', ''],
    ['men', 'hoodies', 'Heavyweight Hoodie', 790, 0, '#5c0606', 'hot'],
    ['men', 'hoodies', 'Zip Hoodie', 850, 0, '#1b1214', ''],
    ['men', 'hoodies', 'Washed Hoodie', 720, 899, '#8a7a6a', ''],
    ['men', 'jackets', 'Bomber Jacket', 1250, 0, '#5b6141', 'hot'],
    ['men', 'jackets', 'Denim Jacket', 1100, 0, '#1f2a44', ''],
    ['men', 'jackets', 'Windbreaker', 980, 0, '#1b1214', 'new'],
    ['men', 'pants', 'Cargo Pants', 750, 0, '#5b6141', 'hot'],
    ['men', 'pants', 'Straight Jeans', 690, 0, '#1f2a44', ''],
    ['men', 'pants', 'Joggers', 520, 650, '#6e6e73', ''],

    ['women', 'tops', 'Cropped Tee', 300, 0, '#e9dfd2', ''],
    ['women', 'tops', 'Ribbed Top', 260, 0, '#d98a8a', 'new'],
    ['women', 'tops', 'Graphic Baby Tee', 280, 340, '#1b1214', ''],
    ['women', 'dresses', 'Slip Dress', 650, 0, '#7a1520', 'new'],
    ['women', 'dresses', 'Midi Dress', 720, 0, '#cdb79a', ''],
    ['women', 'dresses', 'Denim Dress', 780, 0, '#1f2a44', 'hot'],
    ['women', 'jackets', 'Cropped Bomber', 1150, 0, '#d98a8a', ''],
    ['women', 'jackets', 'Puffer Jacket', 1400, 0, '#1b1214', 'hot'],
    ['women', 'jackets', 'Trench Coat', 1500, 1800, '#cdb79a', ''],
    ['women', 'pants', 'Wide-Leg Jeans', 700, 0, '#9db7d1', ''],
    ['women', 'pants', 'Cargo Pants', 730, 0, '#5b6141', ''],
    ['women', 'pants', 'Leggings', 380, 450, '#1b1214', ''],

    ['kids', 'tshirts', 'Mini Tee', 200, 0, '#9db7d1', ''],
    ['kids', 'tshirts', 'Graphic Tee', 220, 0, '#7a1520', 'new'],
    ['kids', 'tshirts', 'Basic Tee', 180, 230, '#e9dfd2', ''],
    ['kids', 'jackets', 'Kids Bomber', 650, 0, '#1f2a44', ''],
    ['kids', 'jackets', 'Hooded Jacket', 700, 0, '#5b6141', 'new'],
    ['kids', 'jackets', 'Kids Windbreaker', 600, 750, '#d98a8a', ''],
    ['kids', 'pants', 'Joggers', 320, 0, '#6e6e73', ''],
    ['kids', 'pants', 'Cargo Pants', 380, 0, '#5b6141', ''],
    ['kids', 'pants', 'Kids Jeans', 400, 0, '#1f2a44', 'hot']
  ].map((r, i) => ({
    id: `${r[0]}-${r[1]}-${i}`,
    col: r[0], cat: r[1], name: r[2], price: r[3], old: r[4] || 0, color: r[5], flag: r[6],
    type: GARMENT[r[1]],
    sizes: r[0] === 'kids' ? SIZES.kids : SIZES.adult,
    // لو عندك صورة حقيقية للمنتج حط مسارها هنا بدل الرسمة: image: 'image/xxx.jpg'
    image: ''
  }));

  const BY_ID = Object.fromEntries(CATALOG.map(p => [p.id, p]));
  const catLabel = (col, cat) => (COLLECTIONS[col].cats.find(c => c[0] === cat) || [, cat])[1];

  /* ---------- أدوات صغيرة ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => `${Number(n).toLocaleString('en-US')} ${STORE.currency}`;
  const page = document.body.dataset.page || 'index';

  /* ---------- رسم الملابس (SVG) ---------- */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const mix = c => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
    const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
  }

  function art(type, color) {
    const dk = shade(color, -0.35);
    const hi = shade(color, 0.12);
    const st = `stroke="${dk}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
    const f = `fill="${color}" ${st}`;
    const line = d => `<path d="${d}" fill="none" ${st}/>`;
    const shapes = {
      tshirt: `<path d="M60 30 L85 22 Q100 40 115 22 L140 30 L174 64 L154 84 L138 72 L138 208 L62 208 L62 72 L46 84 L26 64 Z" ${f}/>${line('M85 22 Q100 40 115 22')}`,
      top: `<path d="M72 28 L88 28 Q100 54 112 28 L128 28 L142 72 L128 86 L128 174 L72 174 L72 86 L58 72 Z" ${f}/>${line('M88 28 Q100 54 112 28')}`,
      hoodie: `<path d="M66 46 L134 46 L150 62 L156 182 L128 186 L126 214 L74 214 L72 186 L44 182 L50 62 Z" ${f}/><path d="M76 48 Q100 4 124 48 Q100 72 76 48 Z" fill="${hi}" ${st}/>${line('M76 150 L124 150 L130 184 L70 184 Z')}${line('M94 66 L94 96 M106 66 L106 96')}`,
      jacket: `<path d="M66 46 L134 46 L150 62 L156 182 L128 186 L126 214 L74 214 L72 186 L44 182 L50 62 Z" ${f}/><path d="M72 46 L100 70 L128 46 L118 34 L100 44 L82 34 Z" fill="${hi}" ${st}/>${line('M100 70 L100 214')}${line('M80 150 L92 150 M108 150 L120 150')}`,
      pants: `<path d="M62 30 L138 30 L148 216 L108 216 L100 96 L92 216 L52 216 Z" ${f}/><path d="M62 30 L138 30 L138 46 L62 46 Z" fill="${dk}" ${st}/>${line('M100 46 L100 96')}`,
      dress: `<path d="M80 22 L92 22 Q100 42 108 22 L120 22 L128 78 L158 214 L42 214 L72 78 Z" ${f}/><path d="M72 78 L128 78 L130 92 L70 92 Z" fill="${dk}" ${st}/>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240">${shapes[type] || shapes.tshirt}</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  const productImg = p => p.image || art(p.type, p.color);

  /* ---------- التخزين (المفضلة والسلة) ---------- */
  const mem = {};
  const read = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return mem[key] || []; } };
  const write = (key, val) => { mem[key] = val; try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* التخزين محجوب */ } };

  const getFavs = () => read('sw_favs').filter(id => BY_ID[id]);
  const getBag = () => read('sw_bag').filter(l => BY_ID[l.id] && l.qty > 0);
  const isFav = id => getFavs().includes(id);

  function toggleFav(id) {
    const favs = getFavs();
    const i = favs.indexOf(id);
    if (i === -1) favs.push(id); else favs.splice(i, 1);
    write('sw_favs', favs);
    return i === -1;
  }

  function addToBag(id, size) {
    const bag = getBag();
    const line = bag.find(l => l.id === id && l.size === size);
    if (line) line.qty = Math.min(line.qty + 1, 20); else bag.push({ id, size, qty: 1 });
    write('sw_bag', bag);
  }

  function changeQty(key, delta) {
    const bag = getBag();
    const line = bag.find(l => `${l.id}|${l.size}` === key);
    if (!line) return;
    line.qty = Math.max(0, Math.min(20, line.qty + delta));
    write('sw_bag', bag.filter(l => l.qty > 0));
  }

  function removeLine(key) { write('sw_bag', getBag().filter(l => `${l.id}|${l.size}` !== key)); }

  /* ---------- إشعارات صغيرة ---------- */
  let toastBox;
  function toast(msg) {
    if (!toastBox) {
      toastBox = document.createElement('div');
      toastBox.className = 'toasts';
      toastBox.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastBox);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    toastBox.appendChild(t);
    setTimeout(() => t.classList.add('out'), 1800);
    setTimeout(() => t.remove(), 2200);
  }

  /* ---------- الهيدر والفوتر ---------- */
  function headerHTML() {
    const links = Object.entries(COLLECTIONS).map(([key, c]) => `
      <li class="nav__item">
        <a class="nav__link${page === key ? ' active' : ''}" href="${key}.html">${c.label}</a>
        <div class="nav__sub">${c.cats.map(([cat, label]) => `<a href="${key}.html#${cat}">${label}</a>`).join('')}</div>
      </li>`).join('');

    return `
    <header class="site-header">
      <div class="wrap header__row">
        <button type="button" class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i class="fa-solid fa-bars"></i></button>
        <a class="logo" href="index.html">Street<span>wear</span></a>
        <div class="header__icons">
          <a class="icon-link" href="favorites.html" aria-label="Favorites" title="المفضلة"><i class="fa-regular fa-heart"></i><span class="badge" id="favBadge"></span></a>
          <a class="icon-link" href="bag.html" aria-label="Shopping bag" title="السلة"><i class="fa-solid fa-bag-shopping"></i><span class="badge" id="bagBadge"></span></a>
        </div>
        <form class="search" id="searchForm" role="search" autocomplete="off">
          <label class="sr-only" for="search-input">Search products</label>
          <input class="header-input" type="search" id="search-input" placeholder="Search products" aria-controls="searchResults">
          <button class="search__btn" type="submit" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
          <div class="search__results" id="searchResults" role="listbox"></div>
        </form>
      </div>
      <nav class="nav" id="nav" aria-label="Main">
        <ul class="wrap nav__list">
          ${links}
          <li class="nav__item"><a class="nav__link" href="index.html#sale">Sale</a></li>
          <li class="nav__item"><a class="nav__link" href="index.html#trend">Trending</a></li>
        </ul>
      </nav>
    </header>`;
  }

  function footerHTML() {
    const wa = `https://wa.me/${STORE.whatsapp}`;
    return `
    <footer class="site-footer">
      <div class="footer__inner">
        <p class="footer__brand">${esc(STORE.name)}</p>
        <p class="footer__text">Follow us or reach out directly for orders &amp; inquiries.</p>
        <nav class="footer__links" aria-label="Footer">
          <a href="men.html">Men</a><a href="women.html">Women</a><a href="kids.html">Kids</a>
          <a href="favorites.html">Favorites</a><a href="bag.html">Bag</a>
        </nav>
        <div class="social" aria-label="Social media links">
          <a class="whatsapp" href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
          <a class="instagram" href="${esc(STORE.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a class="facebook" href="${esc(STORE.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        </div>
        <p class="footer__copy">© 2026 All rights reserved.</p>
      </div>
    </footer>`;
  }

  function mount(id, html) {
    const slot = document.getElementById(id);
    if (!slot) return null;
    const tpl = document.createElement('template');
    tpl.innerHTML = html.trim();
    const el = tpl.content.firstElementChild;
    slot.replaceWith(el);
    return el;
  }

  function updateBadges() {
    const fav = getFavs().length;
    const bag = getBag().reduce((s, l) => s + l.qty, 0);
    const set = (id, n) => { const b = document.getElementById(id); if (!b) return; b.textContent = n > 99 ? '99+' : n; b.classList.toggle('show', n > 0); };
    set('favBadge', fav);
    set('bagBadge', bag);
  }

  /* ---------- المنيو (موبايل) ---------- */
  function initMenu(header) {
    const btn = $('#menuBtn', header), nav = $('#nav', header);
    const setOpen = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
    };
    btn.addEventListener('click', e => { e.stopPropagation(); setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', e => { if (!header.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 768) setOpen(false); });

    const setH = () => document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    setH();
    if ('ResizeObserver' in window) new ResizeObserver(setH).observe(header); else window.addEventListener('resize', setH);
  }

  /* ---------- البحث ---------- */
  function initSearch(header) {
    const form = $('#searchForm', header), input = $('#search-input', header), box = $('#searchResults', header);
    let timer, current = [];

    const close = () => box.classList.remove('open');
    const link = p => `${p.col}.html?p=${encodeURIComponent(p.id)}#${p.cat}`;

    function run() {
      const q = input.value.trim().toLowerCase();
      if (!q) { close(); current = []; return; }
      const words = q.split(/\s+/);
      current = CATALOG.filter(p => {
        const hay = `${p.name} ${COLLECTIONS[p.col].label} ${catLabel(p.col, p.cat)}`.toLowerCase();
        return words.every(w => hay.includes(w));
      }).slice(0, 6);

      box.innerHTML = current.length
        ? current.map(p => `
          <a class="search__item" role="option" href="${link(p)}">
            <img src="${productImg(p)}" alt="">
            <span><strong>${esc(p.name)}</strong><small>${COLLECTIONS[p.col].label} · ${esc(catLabel(p.col, p.cat))} · ${money(p.price)}</small></span>
          </a>`).join('')
        : `<p class="search__empty">No products found for “${esc(input.value.trim())}”.</p>`;
      box.classList.add('open');
    }

    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); });
    input.addEventListener('focus', () => { if (input.value.trim()) run(); });
    form.addEventListener('submit', e => { e.preventDefault(); run(); if (current[0]) location.href = link(current[0]); });
    document.addEventListener('click', e => { if (!form.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- كروت المنتجات ---------- */
  function cardHTML(p) {
    const fav = isFav(p.id);
    const pct = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const tag = p.old ? `<span class="tag tag--sale">-${pct}%</span>`
      : p.flag === 'new' ? '<span class="tag">New</span>'
      : p.flag === 'hot' ? '<span class="tag">Trending</span>' : '';
    return `
    <article class="card" data-id="${p.id}">
      <div class="card__media">
        ${tag}
        <button type="button" class="fav${fav ? ' on' : ''}" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from favorites' : 'Add to favorites'}">
          <i class="fa-${fav ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <img src="${productImg(p)}" alt="${esc(p.name)}" loading="lazy" width="200" height="240">
      </div>
      <div class="card__body">
        <h3 class="card__name">${esc(p.name)}</h3>
        <p class="price"><span class="now${p.old ? ' sale' : ''}">${money(p.price)}</span>${p.old ? `<s>${money(p.old)}</s>` : ''}</p>
        <div class="sizes" role="group" aria-label="Choose size">
          ${p.sizes.map(s => `<button type="button" class="size" data-size="${s}" aria-pressed="false">${s}</button>`).join('')}
        </div>
        <button type="button" class="btn btn--dark btn--block" data-add="${p.id}"><i class="fa-solid fa-bag-shopping"></i> Add to bag</button>
      </div>
    </article>`;
  }

  const gridHTML = list => list.map(cardHTML).join('');

  function syncFavButtons() {
    $$('.fav').forEach(btn => {
      const on = isFav(btn.dataset.fav);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
      btn.innerHTML = `<i class="fa-${on ? 'solid' : 'regular'} fa-heart"></i>`;
    });
  }

  function onClick(e) {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      const added = toggleFav(favBtn.dataset.fav);
      toast(added ? 'Added to favorites' : 'Removed from favorites');
      syncFavButtons(); updateBadges();
      if (page === 'favorites') renderFavorites();
      return;
    }

    const sizeBtn = e.target.closest('.size');
    if (sizeBtn) {
      const group = sizeBtn.parentElement;
      $$('.size', group).forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
      sizeBtn.classList.add('on'); sizeBtn.setAttribute('aria-pressed', 'true');
      return;
    }

    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const card = addBtn.closest('.card');
      const size = $('.size.on', card);
      if (!size) {
        const g = $('.sizes', card);
        g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake');
        toast('Pick a size first');
        return;
      }
      addToBag(addBtn.dataset.add, size.dataset.size);
      updateBadges();
      toast(`Added to bag (${size.dataset.size})`);
      return;
    }

    const qty = e.target.closest('[data-qty]');
    if (qty) { changeQty(qty.dataset.key, Number(qty.dataset.qty)); updateBadges(); renderBag(); return; }

    const rm = e.target.closest('[data-remove]');
    if (rm) { removeLine(rm.dataset.remove); updateBadges(); renderBag(); toast('Removed from bag'); return; }

    if (e.target.closest('[data-clear]')) { write('sw_bag', []); updateBadges(); renderBag(); }
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function renderHome() {
    $$('[data-art]').forEach(img => {
      const [type, color] = img.dataset.art.split(':');
      img.src = art(type, `#${color}`);
    });
    const trend = $('#trend-grid'), sale = $('#sale-grid');
    if (trend) trend.innerHTML = gridHTML(CATALOG.filter(p => p.flag === 'hot').slice(0, 8));
    if (sale) sale.innerHTML = gridHTML(CATALOG.filter(p => p.old).slice(0, 8));
  }

  /* ---------- صفحات الأقسام (رجالي / حريمي / أطفال) ---------- */
  function renderCollection() {
    const col = COLLECTIONS[page];
    const root = $('#catalog');
    if (!col || !root) return;

    let sort = 'default';
    const draw = () => {
      root.innerHTML = col.cats.map(([cat, label]) => {
        let list = CATALOG.filter(p => p.col === page && p.cat === cat);
        if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
        if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
        return `<section class="cat-block" id="${cat}"><h2>${label}</h2><div class="grid">${gridHTML(list)}</div></section>`;
      }).join('');
    };
    draw();

    const bar = mount('toolbar', `
      <div class="toolbar">
        <div class="wrap toolbar__row">
          <nav class="chips" aria-label="Categories">${col.cats.map(([cat, label]) => `<a class="chip" href="#${cat}" data-chip="${cat}">${label}</a>`).join('')}</nav>
          <label class="sr-only" for="sortSelect">Sort by</label>
          <select class="select" id="sortSelect">
            <option value="default">Sort: Featured</option>
            <option value="asc">Price: Low to high</option>
            <option value="desc">Price: High to low</option>
          </select>
        </div>
      </div>`);
    if (bar) $('#sortSelect', bar).addEventListener('change', e => { sort = e.target.value; draw(); });

    // تمييز القسم الحالي أثناء التمرير
    const chips = $$('[data-chip]');
    const mark = id => chips.forEach(c => c.classList.toggle('active', c.dataset.chip === id));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) mark(en.target.id); });
      }, { rootMargin: '-35% 0px -60% 0px' });
      const watch = () => $$('.cat-block').forEach(s => io.observe(s));
      watch();
      if (bar) $('#sortSelect', bar).addEventListener('change', watch);
    }
    mark((location.hash || `#${col.cats[0][0]}`).slice(1));

    // لو جاي من البحث: روح للمنتج ونوّره
    const pid = new URLSearchParams(location.search).get('p');
    if (pid) {
      const card = $(`.card[data-id="${CSS.escape(pid)}"]`);
      if (card) setTimeout(() => { card.scrollIntoView({ block: 'center' }); card.classList.add('flash'); }, 150);
    }
  }

  /* ---------- المفضلة ---------- */
  function renderFavorites() {
    const root = $('#fav-root');
    if (!root) return;
    const list = getFavs().map(id => BY_ID[id]);
    root.innerHTML = list.length
      ? `<div class="grid">${gridHTML(list)}</div>`
      : `<div class="empty"><i class="fa-regular fa-heart" aria-hidden="true"></i><h2>No favorites yet</h2><p>Tap the heart on any product to save it here.</p><a class="btn btn--wine" href="men.html">Start shopping</a></div>`;
  }

  /* ---------- السلة ---------- */
  function renderBag() {
    const root = $('#bag-root');
    if (!root) return;
    const bag = getBag();

    if (!bag.length) {
      root.innerHTML = `<div class="empty"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i><h2>Your bag is empty</h2><p>Pick something you like and it will show up here.</p><a class="btn btn--wine" href="men.html">Browse products</a></div>`;
      return;
    }

    const items = bag.reduce((s, l) => s + l.qty, 0);
    const total = bag.reduce((s, l) => s + l.qty * BY_ID[l.id].price, 0);

    const lines = bag.map(l => {
      const p = BY_ID[l.id], key = `${l.id}|${l.size}`;
      return `
      <div class="line">
        <img src="${productImg(p)}" alt="${esc(p.name)}">
        <div>
          <h3>${esc(p.name)}</h3>
          <small>${COLLECTIONS[p.col].label} · Size ${esc(l.size)} · ${money(p.price)}</small><br>
          <div class="qty">
            <button type="button" data-qty="-1" data-key="${esc(key)}" aria-label="Decrease quantity">−</button>
            <span aria-live="polite">${l.qty}</span>
            <button type="button" data-qty="1" data-key="${esc(key)}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="line__right">
          <strong>${money(p.price * l.qty)}</strong>
          <button type="button" class="remove" data-remove="${esc(key)}">Remove</button>
        </div>
      </div>`;
    }).join('');

    const msg = [`Hi ${STORE.name}, I'd like to order:`]
      .concat(bag.map(l => `- ${BY_ID[l.id].name} (${l.size}) x${l.qty} = ${money(BY_ID[l.id].price * l.qty)}`))
      .concat([`Total: ${money(total)}`]).join('\n');

    root.innerHTML = `
    <div class="bag">
      <div>${lines}<button type="button" class="remove" data-clear>Clear bag</button></div>
      <aside class="summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div class="summary__row"><span>Items</span><span>${items}</span></div>
        <div class="summary__row total"><span>Total</span><span>${money(total)}</span></div>
        <a class="btn btn--wine btn--block" target="_blank" rel="noopener noreferrer" href="https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}"><i class="fa-brands fa-whatsapp"></i> Order on WhatsApp</a>
        <small>Your order details are sent as a WhatsApp message. Delivery and payment are confirmed there.</small>
      </aside>
    </div>`;
  }

  /* ---------- تشغيل ---------- */
  const header = mount('site-header', headerHTML());
  mount('site-footer', footerHTML());
  if (header) { initMenu(header); initSearch(header); }

  if (page === 'index') renderHome();
  else if (COLLECTIONS[page]) renderCollection();
  else if (page === 'favorites') renderFavorites();
  else if (page === 'bag') renderBag();

  updateBadges();
  document.addEventListener('click', onClick);
  window.addEventListener('storage', e => {
    if (e.key !== 'sw_favs' && e.key !== 'sw_bag') return;
    updateBadges(); syncFavButtons();
    if (page === 'favorites') renderFavorites();
    if (page === 'bag') renderBag();
  });
})();
