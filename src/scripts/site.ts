// Interacciones del sitio. Todo es progresivo: sin JS el contenido se ve igual.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Revelar al entrar en pantalla ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
$$('.rv, .rv-clip, .line-mask').forEach((el) => io.observe(el));

/* ---------- Idioma elegido ---------- */
$$('[data-lang]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('cs-lang', a.dataset.lang!); } catch {} }));

/* ---------- Navegación: tema según la sección, ocultar al bajar ---------- */
const nav = $('.nav');
const navSections = $$('[data-nav]');
let lastY = scrollY;
function updateNav() {
  if (!nav) return;
  const y = scrollY;
  const probe = 36;
  let theme = document.body.dataset.navDefault || 'dark';
  for (const s of navSections) {
    const r = s.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) { theme = s.dataset.nav!; break; }
  }
  nav.dataset.theme = theme;
  nav.classList.toggle('solid', y > 40);
  if (!document.body.classList.contains('menu-open')) nav.classList.toggle('hide', y > 400 && y > lastY + 2);
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
}

/* ---------- Menú móvil ---------- */
const burger = $('.burger');
burger?.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  $('#menu')?.setAttribute('aria-hidden', String(!open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
});
$$('#menu a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

/* ---------- Palabra que rota en el hero ---------- */
const rot = $$('.rot-w');
if (rot.length > 1 && !reduce) {
  let i = 0;
  setInterval(() => {
    const cur = rot[i]; i = (i + 1) % rot.length; const nxt = rot[i];
    cur.classList.remove('on'); cur.classList.add('out');
    nxt.classList.remove('out'); nxt.classList.add('on');
    setTimeout(() => cur.classList.remove('out'), 800);
  }, 2400);
}

/* ---------- Ajustar el nombre gigante al ancho ---------- */
function fitName() {
  const h = $('.hero-name'); if (!h) return;
  const mobile = innerWidth <= 760;
  h.style.fontSize = '100px';
  const avail = h.clientWidth - parseFloat(getComputedStyle(h).paddingLeft) * 2;
  let w = 0;
  if (mobile) $$('.w', h).forEach((x) => { w = Math.max(w, x.scrollWidth); });
  else w = $$('.w', h).reduce((a, x) => a + x.scrollWidth, 0) + parseFloat(getComputedStyle(h).columnGap || '20');
  h.style.fontSize = Math.floor((97 * avail) / w) + 'px';
}
fitName();
addEventListener('resize', fitName);
document.fonts?.ready.then(fitName);

/* ---------- Manifiesto: las palabras se encienden al hacer scroll ---------- */
const statement = $('[data-words]');
if (statement) {
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent!.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'wd'; s.textContent = part; frag.appendChild(s); }
        });
        n.parentNode!.replaceChild(frag, n);
      } else walk(n);
    });
  };
  walk(statement);
  if (reduce) $$('.wd', statement).forEach((w) => w.classList.add('lit'));
}
const words = statement ? $$('.wd', statement) : [];

/* ---------- Contadores ---------- */
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement; countIO.unobserve(el);
    const raw = el.dataset.count || ''; const n = parseInt(raw, 10); const suffix = raw.replace(/^\d+/, '');
    if (isNaN(n) || reduce) return;
    const t0 = performance.now(), dur = 1400;
    const tick = (t: number) => { const p = clamp((t - t0) / dur); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------- Videos que se reproducen solo cuando se ven ---------- */
const vidIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; v.load(); } v.play().catch(() => {}); }
    else v.pause();
  });
}, { threshold: 0.25 });
if (!reduce) $$<HTMLVideoElement>('video[data-autoplay]').forEach((v) => vidIO.observe(v));

/* ---------- Pregunta interactiva ---------- */
const q = $('[data-question]');
if (q) {
  const out = $('.ans-t', q)!, box = $('.ans', q)!;
  let typer = 0;
  $$('.opt', q).forEach((b) => b.addEventListener('click', () => {
    $$('.opt', q).forEach((x) => x.setAttribute('aria-checked', 'false'));
    b.setAttribute('aria-checked', 'true');
    const txt = b.dataset.answer || '';
    clearInterval(typer); out.textContent = ''; box.classList.add('show');
    if (reduce) { out.textContent = txt; return; }
    let i = 0; typer = window.setInterval(() => { out.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(typer); }, 18);
  }));
}

/* ---------- Scroll horizontal fijado (charlas) ---------- */
const hs = $$('[data-hscroll]');
function setupH() {
  hs.forEach((sec) => {
    const track = $('.track', sec)!, pin = $('.pin', sec)!;
    if (innerWidth <= 860 || reduce) { sec.style.height = ''; pin.style.position = ''; track.style.transform = ''; return; }
    const dist = Math.max(0, track.scrollWidth - innerWidth + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pad')) || 0);
    (sec as any)._dist = dist;
    sec.style.height = `${pin.offsetHeight + dist}px`;
    pin.style.position = 'sticky'; pin.style.top = '0';
  });
}
setupH(); addEventListener('resize', setupH); document.fonts?.ready.then(setupH); addEventListener('load', setupH);

/* ---------- Carrusel con flechas (charlas TEDx) ---------- */
$$('[data-carousel]').forEach((sec) => {
  const rail = $('.rail', sec)!, prev = $<HTMLButtonElement>('.prev', sec)!, next = $<HTMLButtonElement>('.next', sec)!;
  const items = $$('.talk', sec);
  const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : rail.clientWidth * 0.8);
  const update = () => {
    prev.disabled = rail.scrollLeft < 8;
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
  };
  prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  rail.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update); update();
});

/* ---------- Video que se expande al hacer scroll ---------- */
const expands = $$('[data-expand]');

/* ---------- Tarjetas apiladas ---------- */
const cards = $$('[data-stack]');

/* ---------- Bucle de scroll ---------- */
const heroVideo = $('.hero-video'); const heroName = $('.hero-name');
const parallax = $$('[data-parallax]');
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    updateNav();
    const vh = innerHeight;
    if (!reduce) {
      if (heroVideo && scrollY < vh * 1.2) {
        const p = clamp(scrollY / vh);
        heroVideo.style.transform = `scale(${1.08 - p * 0.06}) translateY(${p * 12}%)`;
        if (heroName) heroName.style.transform = `translateY(${p * -18}%)`;
      }
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        const k = parseFloat(el.dataset.parallax || '0.1'); const c = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `scale(1.12) translateY(${c * k * -100}%)`;
      });
      if (words.length) {
        const r = statement!.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle('lit', i < n));
      }
      if (innerWidth > 860) cards.forEach((c, i) => {
        const next = cards[i + 1]; if (!next) return;
        const r = next.getBoundingClientRect(); const top = c.getBoundingClientRect().top;
        const overlap = clamp((vh - r.top) / (vh - top));
        c.style.transform = `scale(${1 - overlap * 0.05})`;
        c.style.filter = `brightness(${1 - overlap * 0.35})`;
      });
      expands.forEach((sec) => {
        const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        const p = clamp((-r.top / (sec.offsetHeight - vh)) * 1.35);
        const m = $('.xv-media', sec)!;
        m.style.setProperty('--iy', `${(1 - p) * 18}%`); m.style.setProperty('--ix', `${(1 - p) * 22}%`);
        m.style.setProperty('--r', `${(1 - p) * 6}px`); m.style.setProperty('--s', String(1.15 - p * 0.15));
        $('.xv-txt', sec)!.style.setProperty('--o', String(clamp((p - 0.55) / 0.35)));
      });
      hs.forEach((sec) => {
        const dist = (sec as any)._dist; if (!dist) return;
        const r = sec.getBoundingClientRect();
        const p = clamp(-r.top / (sec.offsetHeight - innerHeight));
        $('.track', sec)!.style.transform = `translate3d(${-p * dist}px,0,0)`;
      });
    }
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Vista previa en silencio al pasar el mouse (YouTube) ---------- */
if (fine && !reduce) {
  $$('[data-preview]').forEach((btn) => {
    const id = btn.dataset.preview; if (!id) return;
    const pv = $('.pv', btn)!; let timer = 0;
    btn.addEventListener('mouseenter', () => {
      timer = window.setTimeout(() => {
        const start = btn.dataset.start || '0';
        pv.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&start=${start}&loop=1&playlist=${id}&modestbranding=1&rel=0&playsinline=1" allow="autoplay; encrypted-media" tabindex="-1" title=""></iframe>`;
        setTimeout(() => pv.classList.add('on'), 900);
      }, 450);
    });
    btn.addEventListener('mouseleave', () => { clearTimeout(timer); pv.classList.remove('on'); setTimeout(() => { if (!pv.classList.contains('on')) pv.innerHTML = ''; }, 600); });
  });
}

/* ---------- Modal de video ---------- */
const modal = $<HTMLDialogElement>('#vmodal');
function closeModal() { if (!modal) return; $('.vm-frame', modal)!.innerHTML = ''; modal.close(); }
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest('[data-video]') as HTMLElement | null;
  if (!t || !modal) return;
  e.preventDefault();
  $('.vm-frame', modal)!.innerHTML = `<iframe src="${t.dataset.video}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`;
  modal.showModal();
});
modal?.addEventListener('click', (e) => { if (e.target === modal || (e.target as HTMLElement).closest('[data-close]')) closeModal(); });
modal?.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });

/* ---------- Arrastrar para desplazar ---------- */
$$('[data-drag]').forEach((el) => {
  let down = false, sx = 0, sl = 0, moved = false;
  el.addEventListener('pointerdown', (e) => { if ((e as PointerEvent).pointerType !== 'mouse') return; down = true; moved = false; sx = (e as PointerEvent).clientX; sl = el.scrollLeft; el.classList.add('dragging'); });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = (e as PointerEvent).clientX - sx; if (Math.abs(dx) > 3) moved = true; el.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { down = false; el.classList.remove('dragging'); });
  el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
});

/* ---------- Cursor: el punto rojo (el outlier) ---------- */
const cursor = $('.cursor');
if (cursor && fine && !reduce) {
  const label = $('b', cursor)!; let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; cursor.classList.add('live'); });
  document.addEventListener('mouseleave', () => cursor.classList.remove('live'));
  const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null;
    if (t) { label.textContent = t.dataset.cursor || ''; cursor.classList.add('has-label'); } else cursor.classList.remove('has-label');
  });
}

/* ---------- Formularios ---------- */
async function post(endpoint: string, data: FormData) {
  const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('form');
}
$$<HTMLFormElement>('form[data-newsletter]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(f); if (data.get('botcheck')) return;
  const ep = f.dataset.endpoint;
  try { if (ep) await post(ep, data); } catch {}
  f.hidden = true; const ok = f.parentElement!.querySelector('.ok') as HTMLElement; ok.hidden = false;
}));
$$<HTMLFormElement>('form[data-quote]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(f); if (data.get('botcheck')) return;
  const ep = f.dataset.endpoint; const done = () => { f.hidden = true; (f.parentElement!.querySelector('.ok') as HTMLElement).hidden = false; };
  if (ep) { try { await post(ep, data); done(); return; } catch {} }
  // Sin servicio de formularios configurado: abre el correo con todo prellenado
  const lines: string[] = []; data.forEach((v, k) => { if (k !== 'botcheck' && k !== 'subject' && v) lines.push(`${k}: ${v}`); });
  location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent(String(data.get('subject') || 'Speaking request'))}&body=${encodeURIComponent(lines.join('\n'))}`;
  done();
}));

/* ---------- En celular (sin hover): la foto se pinta a color cuando está al centro de la pantalla ---------- */
if (matchMedia('(hover: none)').matches && !reduce) {
  const colorIO = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
  $$('img.bw').forEach((im) => colorIO.observe(im));
}

/* Reservas: ver scripts/booking.ts (solo se carga en Pick my brain) */
