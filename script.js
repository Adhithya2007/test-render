const $ = s => document.querySelector(s);
const fmt = n => '₹' + n.toLocaleString('en-IN');
const SAF = '#ff9933', GRN = '#138808', NAVY = '#06038d', INK = '#10163a', LIME = '#3ddc2a';

/* Each category is one full-bleed colour section */
const CATS = [
  { k: 'Breakfast', e: '🥞', bg: SAF,       t: INK,  acc: GRN,  pill: SAF },
  { k: 'Starters',  e: '🍗', bg: GRN,       t: '#fff', acc: SAF,  pill: LIME },
  { k: 'Mains',     e: '🍛', bg: NAVY,      t: '#fff', acc: LIME, pill: '#fff' },
  { k: 'Desserts',  e: '🍨', bg: '#ffd9a3', t: INK,  acc: NAVY, pill: SAF },
  { k: 'Drinks',    e: '🥭', bg: '#bdeeb6', t: INK,  acc: SAF,  pill: LIME }
];

// c = category, v = veg, r = rating, s = spice level (0-3), g = tag
const MENU = [
  { id: 1,  c: 'Breakfast', n: 'Ghee Podi Dosa',      p: 120, e: '🥞', v: 1, r: 4.8, s: 1, g: 'Bestseller' },
  { id: 2,  c: 'Breakfast', n: 'Idli Sambar',         p: 80,  e: '🍚', v: 1, r: 4.6, s: 0 },
  { id: 3,  c: 'Breakfast', n: 'Masala Dosa',         p: 110, e: '🌯', v: 1, r: 4.7, s: 1 },
  { id: 4,  c: 'Breakfast', n: 'Ven Pongal',          p: 90,  e: '🍲', v: 1, r: 4.5, s: 0 },
  { id: 5,  c: 'Breakfast', n: 'Poori Masala',        p: 100, e: '🥙', v: 1, r: 4.4, s: 1 },
  { id: 6,  c: 'Breakfast', n: 'Onion Uttapam',       p: 105, e: '🧅', v: 1, r: 4.3, s: 1 },

  { id: 7,  c: 'Starters',  n: 'Chicken 65',          p: 220, e: '🍗', v: 0, r: 4.8, s: 3, g: 'Bestseller' },
  { id: 8,  c: 'Starters',  n: 'Paneer Tikka',        p: 240, e: '🧀', v: 1, r: 4.6, s: 2 },
  { id: 9,  c: 'Starters',  n: 'Medu Vada',           p: 90,  e: '🍩', v: 1, r: 4.5, s: 1 },
  { id: 10, c: 'Starters',  n: 'Gobi Manchurian',     p: 180, e: '🥦', v: 1, r: 4.4, s: 2 },
  { id: 11, c: 'Starters',  n: 'Fish Fry',            p: 260, e: '🐟', v: 0, r: 4.7, s: 3 },
  { id: 12, c: 'Starters',  n: 'Pepper Mushroom',     p: 200, e: '🍄', v: 1, r: 4.3, s: 2 },

  { id: 13, c: 'Mains',     n: 'Chettinad Chicken',   p: 320, e: '🍛', v: 0, r: 4.9, s: 3 },
  { id: 14, c: 'Mains',     n: 'Mutton Biryani',      p: 380, e: '🍖', v: 0, r: 4.9, s: 2, g: 'Bestseller' },
  { id: 15, c: 'Mains',     n: 'Veg Biryani',         p: 240, e: '🥘', v: 1, r: 4.6, s: 2 },
  { id: 16, c: 'Mains',     n: 'Paneer Butter Masala',p: 280, e: '🍅', v: 1, r: 4.7, s: 1 },
  { id: 17, c: 'Mains',     n: 'Parotta Salna',       p: 150, e: '🥟', v: 1, r: 4.6, s: 2 },
  { id: 18, c: 'Mains',     n: 'Full Meals',          p: 180, e: '🍽️', v: 1, r: 4.8, s: 1 },

  { id: 19, c: 'Desserts',  n: 'Gulab Jamun',         p: 90,  e: '🍡', v: 1, r: 4.7, s: 0, g: 'Bestseller' },
  { id: 20, c: 'Desserts',  n: 'Semiya Payasam',      p: 110, e: '🥣', v: 1, r: 4.6, s: 0 },
  { id: 21, c: 'Desserts',  n: 'Rasmalai',            p: 130, e: '🍮', v: 1, r: 4.5, s: 0 },
  { id: 22, c: 'Desserts',  n: 'Jalebi',              p: 100, e: '🍥', v: 1, r: 4.4, s: 0 },

  { id: 23, c: 'Drinks',    n: 'Filter Coffee',       p: 60,  e: '☕', v: 1, r: 4.9, s: 0, g: 'Bestseller' },
  { id: 24, c: 'Drinks',    n: 'Mango Lassi',         p: 110, e: '🥭', v: 1, r: 4.7, s: 0 },
  { id: 25, c: 'Drinks',    n: 'Rose Milk',           p: 80,  e: '🌹', v: 1, r: 4.5, s: 0 },
  { id: 26, c: 'Drinks',    n: 'Masala Chai',         p: 40,  e: '🍵', v: 1, r: 4.6, s: 1 },
  { id: 27, c: 'Drinks',    n: 'Lime Soda',           p: 70,  e: '🍋', v: 1, r: 4.3, s: 0 },
  { id: 28, c: 'Drinks',    n: 'Jigarthanda',         p: 120, e: '🥛', v: 1, r: 4.8, s: 0 }
];

const cart = {};
let active = null, seenIO = null, spyIO = null;

/* Chakra-style wheel, colour follows currentColor */
const wheel = () => {
  let s = '<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46" fill="none" stroke="currentColor" stroke-width="3"/><circle r="7" fill="currentColor"/>';
  for (let i = 0; i < 24; i++)
    s += `<g transform="rotate(${i * 15})"><line y1="-8" y2="-42" stroke="currentColor" stroke-width="1.5"/><circle cy="-40" r="1.8" fill="currentColor"/></g>`;
  return s + '</svg>';
};
$('#heroWheel').innerHTML = wheel();
$('#doneWheel').innerHTML = wheel();
$('#track').innerHTML = [...MENU, ...MENU].map(m => `<span>${m.e} ${m.n}</span>`).join('');

/* Cards */
const card = (m, i) => `
<article class="card${cart[m.id] ? ' on' : ''}" data-id="${m.id}" style="--i:${i}">
  <div class="top">
    <div class="pic">${m.e}</div>
    <div class="tr"><i class="dot ${m.v ? 'veg' : 'non'}" title="${m.v ? 'Veg' : 'Non-veg'}"></i>${m.g ? `<span class="tag">${m.g}</span>` : ''}</div>
  </div>
  <h3>${m.n}</h3>
  <div class="meta"><span>★ ${m.r.toFixed(1)}</span><span class="hot" title="Spice level">${'🌶️'.repeat(m.s)}</span></div>
  <div class="row"><b>${fmt(m.p)}</b>
    <button class="add" data-a="1">Add</button>
    <div class="step"><button data-a="-1" aria-label="Remove one">−</button><span>${cart[m.id] || 0}</span><button data-a="1" aria-label="Add one">+</button></div>
  </div>
</article>`;

/* Render every category as its own coloured section */
function render() {
  const veg = $('#veg').checked;
  const vis = CATS.map(c => ({ c, items: MENU.filter(m => m.c === c.k && (!veg || m.v)) })).filter(x => x.items.length);
  $('#menu').innerHTML = vis.map(({ c, items }, i) => `
<section class="sec" id="${c.k}" style="--bg:${c.bg};--t:${c.t};--acc:${c.acc};--prev:${i ? vis[i - 1].c.bg : INK}">
  <div class="deco">${wheel()}</div>
  <div class="in">
    <div class="head"><span class="ic">${c.e}</span><h2>${c.k}</h2><span class="n">${items.length}</span></div>
    <div class="grid">${items.map((m, j) => card(m, j)).join('')}</div>
  </div>
</section>`).join('');
  watch();
}

/* Reveal cards when a section scrolls in; highlight the matching tab */
function watch() {
  seenIO && seenIO.disconnect();
  spyIO && spyIO.disconnect();
  seenIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); seenIO.unobserve(e.target); }
  }), { threshold: .08 });
  spyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
    { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.sec').forEach(s => { seenIO.observe(s); spyIO.observe(s); });
}

/* Tabs with a sliding colour pill */
function setActive(k) {
  const b = [...$('#tabs').children].find(x => x.dataset.k === k);
  if (!b) return;
  active = b;
  const c = CATS.find(x => x.k === k);
  $('#pill').style.cssText = `width:${b.offsetWidth}px;transform:translateX(${b.offsetLeft}px);background:${c.pill}`;
  [...$('#tabs').children].forEach(x => { if (x.dataset.k) x.style.color = x === b ? INK : ''; });
  $('#tabs').scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' });
}
CATS.forEach(c => {
  const b = document.createElement('button');
  b.dataset.k = c.k;
  b.textContent = `${c.e} ${c.k}`;
  b.onclick = () => (document.getElementById(c.k) || document.body).scrollIntoView({ behavior: 'smooth' });
  $('#tabs').append(b);
});

/* Cart */
const total = () => MENU.reduce((s, m) => s + (cart[m.id] || 0) * m.p, 0);
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);

function sync() {
  const n = count();
  $('#cnt').textContent = n + (n === 1 ? ' item' : ' items');
  $('#tot').textContent = fmt(total());
  $('#bar').classList.toggle('show', n > 0);
  const t = $('#tot');
  t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump');
}

function fly(from, emoji) {
  const r = from.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'fly';
  s.textContent = emoji;
  s.style.cssText = `left:${r.left + r.width / 2 - 20}px;top:${r.top + r.height / 2 - 20}px`;
  document.body.append(s);
  const dx = innerWidth / 2 - 110 - (r.left + r.width / 2);
  const dy = innerHeight - 46 - (r.top + r.height / 2);
  s.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * .45}px,${dy * .45 - 100}px) scale(1.5)`, opacity: 1, offset: .45 },
    { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .2 }
  ], { duration: 750, easing: 'cubic-bezier(.5,0,.6,1)' }).onfinish = () => s.remove();
}

$('#menu').onclick = e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const el = b.closest('.card'), id = +el.dataset.id, d = +b.dataset.a;
  const m = MENU.find(x => x.id === id);
  cart[id] = Math.max(0, (cart[id] || 0) + d);
  if (!cart[id]) delete cart[id];
  el.classList.toggle('on', !!cart[id]);
  el.querySelector('.step span').textContent = cart[id] || 0;
  sync();
  if (d > 0) {
    const pic = el.querySelector('.pic');
    pic.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.35) rotate(-14deg)' }, { transform: 'scale(1)' }],
      { duration: 480, easing: 'cubic-bezier(.3,1.6,.5,1)' }
    );
    el.closest('.sec').querySelector('.deco svg').animate(
      [{ rotate: '0deg' }, { rotate: '360deg' }],
      { duration: 1000, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
    fly(pic, m.e);
  }
};

/* Veg only */
$('#veg').onchange = () => { render(); if (active) setActive(active.dataset.k); };

/* Order panel */
const closeOv = () => { $('#ov').hidden = true; };
$('#view').onclick = () => {
  $('#lines').innerHTML = MENU.filter(m => cart[m.id])
    .map(m => `<li><span>${m.e} ${cart[m.id]} × ${m.n}</span><b>${fmt(cart[m.id] * m.p)}</b></li>`).join('');
  $('#sum').textContent = fmt(total());
  $('#order').hidden = false;
  $('#done').hidden = true;
  $('#ov').hidden = false;
};
document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeOv);
$('#ov').onclick = e => { if (e.target.id === 'ov') closeOv(); };
addEventListener('keydown', e => { if (e.key === 'Escape') closeOv(); });

$('#confirm').onclick = () => {
  $('#token').textContent = '#' + (Math.random() * 9000 + 1000 | 0);
  $('#order').hidden = true;
  $('#done').hidden = false;
  Object.keys(cart).forEach(k => delete cart[k]);
  render();
  sync();
  confetti();
};

/* Tricolour confetti */
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('#fx'), x = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = [SAF, GRN, NAVY, '#ffffff', LIME];
  const ps = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2, y: innerHeight * .55,
    vx: (Math.random() - .5) * 18, vy: -Math.random() * 18 - 6,
    s: Math.random() * 9 + 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
    c: cols[Math.random() * cols.length | 0]
  }));
  (function frame() {
    x.clearRect(0, 0, cv.width, cv.height);
    let alive = 0;
    ps.forEach(p => {
      p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y > cv.height + 30) return;
      alive++;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r);
      x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      if (p.c === '#ffffff') { x.strokeStyle = NAVY; x.strokeRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
      x.restore();
    });
    alive ? requestAnimationFrame(frame) : x.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* Init */
render();
document.fonts.ready.then(() => setActive('Breakfast'));
addEventListener('resize', () => active && setActive(active.dataset.k));