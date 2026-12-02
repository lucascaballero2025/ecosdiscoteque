const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- WhatsApp ---------- */
const waURL = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
$('#waLink').href = waURL('Hola! Quiero hacer una consulta.');
$('#yr').textContent = new Date().getFullYear();

/* ---------- Preloader ---------- */
addEventListener('load', () => setTimeout(() => $('#pre').classList.add('off'), 1300));

/* ---------- Nav ---------- */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
addEventListener('scroll', () => nav.classList.toggle('sc', scrollY > 30), { passive: true });
burger.onclick = () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
};
$$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
const links = $$('#menu a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* ---------- Aparición al hacer scroll ---------- */
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
}), { threshold: .12 });
const watchRv = () => $$('.rv:not(.in)').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; rv.observe(el); });

/* ---------- Elementos generados ---------- */
const eqBars = (el, n) => {
  for (let i = 0; i < n; i++) {
    const b = document.createElement('i');
    b.style.animationDuration = (.5 + Math.random() * .9) + 's';
    b.style.animationDelay = (-Math.random() * 1.5) + 's';
    el.appendChild(b);
  }
};
eqBars($('#heroEq'), 70); eqBars($('#audioEq'), 18);

const fx = $('#fx');
for (let i = 0; i < 18; i++) { const d = document.createElement('i'); d.style.animationDelay = (-Math.random() * 1.2) + 's'; fx.appendChild(d); }

const laser = $('#laser'); let lines = '<g>';
for (let i = -6; i <= 6; i++) lines += `<line x1="100" y1="0" x2="${100 + i * 26}" y2="130"/>`;
laser.innerHTML = lines + '</g>';

const perim = $('#perim'), N = 14;
for (let i = 0; i < N * 2 + 8; i++) {
  const d = document.createElement('i'); let x, y;
  if (i < N) { x = 6 + i * (88 / N); y = 7; }
  else if (i < N * 2) { x = 6 + (i - N) * (88 / N); y = 86; }
  else { const k = i - N * 2; x = k < 4 ? 3 : 94; y = 20 + (k % 4) * 17; }
  d.style.cssText = `left:${x}%;top:${y}%;animation-delay:${(i * 0.09).toFixed(2)}s`;
  perim.appendChild(d);
}

/* ---------- Humo y chispas (canvas) ---------- */
function runWhenVisible(el, fn) {
  let on = false;
  new IntersectionObserver(es => es.forEach(e => on = e.isIntersecting)).observe(el);
  const loop = () => { if (on && !document.hidden) fn(); requestAnimationFrame(loop); };
  loop();
}
function fit(c) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const set = () => { c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); };
  set(); addEventListener('resize', set); return c.getContext('2d');
}
function smoke(c, ambient) {
  const x = fit(c); let P = [];
  runWhenVisible(c, () => {
    const W = c.clientWidth, H = c.clientHeight;
    x.clearRect(0, 0, W, H);
    for (let i = 0; i < (ambient ? 1 : 2); i++) P.push(ambient
      ? { x: Math.random() * W, y: H + 20, vx: (Math.random() - .5) * .5, vy: -.3 - Math.random() * .4, r: 60 + Math.random() * 80, a: .09, d: .0006 }
      : { x: W * .07 + 62, y: H - 36, vx: .9 + Math.random() * 1.2, vy: -.3 - Math.random() * .5, r: 8 + Math.random() * 8, a: .4, d: .0045 });
    P = P.filter(p => p.a > 0);
    for (const p of P) {
      p.x += p.vx; p.y += p.vy; p.r += ambient ? .25 : .55; p.a -= p.d; p.vy -= .003;
      const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(200,255,215,${Math.max(p.a, 0)})`); g.addColorStop(1, 'rgba(200,255,215,0)');
      x.fillStyle = g; x.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
  });
}
function sparks(c) {
  const x = fit(c); let P = [];
  runWhenVisible(c, () => {
    const W = c.clientWidth, H = c.clientHeight;
    x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) P.push({ x: W / 2, y: H - 20, vx: (Math.random() - .5) * 3, vy: -4 - Math.random() * 4.5, l: 1 });
    P = P.filter(p => p.l > 0 && p.y < H);
    for (const p of P) {
      p.x += p.vx; p.y += p.vy; p.vy += .14; p.l -= .012;
      x.fillStyle = Math.random() > .5 ? '#fff' : '#ffe9a8'; x.globalAlpha = Math.max(p.l, 0);
      x.fillRect(p.x, p.y, 2, 2);
    }
    x.globalAlpha = 1;
  });
}
if (!reduce) { smoke($('#heroSmoke'), true); smoke($('#smokeC')); sparks($('#sparkC')); }

/* ---------- Quiénes somos (tabs) ---------- */
$$('.tab').forEach(t => t.onclick = () => {
  $$('.tab').forEach(x => x.classList.toggle('on', x === t));
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.t));
});

/* ---------- Armados ---------- */
$('#armadosGrid').innerHTML = ARMADOS.map((a, i) => `
  <article class="card rv">
    <div class="vis">${a.img ? `<img src="${a.img}" alt="${a.titulo}" loading="lazy" onerror="this.remove()">` : 'Foto próximamente'}</div>
    <h3 style="padding:0">${a.titulo}</h3><p>${a.desc}</p>
    <ul>${a.items.map(it => `<li>${it}</li>`).join('')}</ul>
    <button class="btn ghost" data-reserva data-armado="${a.titulo}">Reservar este armado</button>
  </article>`).join('');
watchRv();

/* ---------- Reserva (modal) ---------- */
const modal = $('#modal'), fr = $('#formReserva');
$('#selEvento').innerHTML = '<option value="">Elegí una opción</option>' + CONFIG.eventos.map(e => `<option>${e}</option>`).join('');
$('#selSalon').innerHTML = '<option value="">Elegí una opción</option>' + CONFIG.salones.map(e => `<option>${e}</option>`).join('');
$('input[name=fecha]').min = new Date().toISOString().split('T')[0];
let armadoSel = '', lastFocus;
const openM = armado => { armadoSel = armado || ''; lastFocus = document.activeElement; modal.classList.add('open'); modal.setAttribute('aria-hidden', false); setTimeout(() => $('input[name=nombre]', fr).focus(), 300); };
const closeM = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', true); lastFocus && lastFocus.focus(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-reserva]'); if (b) openM(b.dataset.armado); });
$('#mx').onclick = closeM;
modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });
fr.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(fr));
  const f = new Date(d.fecha + 'T00:00').toLocaleDateString('es-UY', { day: 'numeric', month: 'long', year: 'numeric' });
  const msg = [`*Solicitud de reserva - Ecos Discoteque*`, `Nombre: ${d.nombre}`, `Tipo de evento: ${d.evento}`, `Salón: ${d.salon}`, `Fecha: ${f}`, `Invitados: ${d.inv}`,
    armadoSel && `Armado de interés: ${armadoSel}`, d.obs && `Comentarios: ${d.obs}`].filter(Boolean).join('\n');
  window.open(waURL(msg), '_blank', 'noopener');
  fr.reset(); closeM();
});

/* ---------- Consultas ---------- */
$('#formConsulta').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  window.open(waURL(`Hola! Soy ${d.nombre}.\n${d.msg}`), '_blank', 'noopener');
  e.target.reset();
});
