// Reserva nativa: elegir día y hora → confirmar → pagar con Recurrente (o confirmar por WhatsApp/correo).
// La disponibilidad se edita en el panel: Ajustes generales → Availability.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

const drawer = $<HTMLDialogElement>('#book');
const dataEl = $('#book-data');
if (drawer && dataEl) {
  const D = JSON.parse(dataEl.textContent || '{}');
  const lang: 'en' | 'es' = D.lang;
  const L = D.strings;
  const av = D.availability;
  const locale = lang === 'es' ? 'es-GT' : 'en-US';
  const GT_OFFSET = -6; // Guatemala no usa horario de verano

  let pkg: any = null, month = 0, day: string | null = null, slot: Date | null = null;
  // ¿Está conectada la API de Recurrente? (RECURRENTE_SECRET_KEY en Vercel)
  let apiEnabled = false, apiTest = false;
  fetch('/api/checkout').then((r) => (r.ok ? r.json() : null)).then((d) => { if (d) { apiEnabled = !!d.enabled; apiTest = !!d.test; } }).catch(() => {});

  // ---------- Fechas disponibles ----------
  const pad = (n: number) => String(n).padStart(2, '0');
  const gtParts = (d: Date) => { const g = new Date(d.getTime() + GT_OFFSET * 3600e3); return { y: g.getUTCFullYear(), m: g.getUTCMonth(), d: g.getUTCDate(), w: g.getUTCDay() }; };
  const key = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const slotDate = (k: string, hm: string) => { const [y, m, d] = k.split('-').map(Number); const [h, mi] = hm.split(':').map(Number); return new Date(Date.UTC(y, m - 1, d, h - GT_OFFSET, mi)); };
  const earliest = Date.now() + av.minNoticeHours * 3600e3;
  const available = new Map<string, Date[]>();
  for (let i = 0; i <= av.daysAhead + 1; i++) {
    const p = gtParts(new Date(Date.now() + i * 864e5));
    const k = key(p.y, p.m, p.d);
    if (!av.weekdays.includes(p.w) || av.blockedDates.includes(k)) continue;
    const slots = av.slots.map((hm: string) => slotDate(k, hm)).filter((s: Date) => s.getTime() >= earliest);
    if (slots.length) available.set(k, slots);
  }
  const months = [...new Set([...available.keys()].map((k) => k.slice(0, 7)))];

  const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
  const fmtDay = (k: string) => cap(slotDate(k, '12:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: av.timezone }));
  const fmtTime = (d: Date, tz = av.timezone) => d.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit', timeZone: tz });
  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const sameTz = new Date().toLocaleString('en-US', { timeZone: localTz }) === new Date().toLocaleString('en-US', { timeZone: av.timezone });

  // ---------- Calendario ----------
  const grid = $('.cal-grid', drawer)!, title = $('.cal-month', drawer)!, list = $('.slot-list', drawer)!, lbl = $('.slots-lbl', drawer)!;
  const dow = $('.cal-dow', drawer)!;
  dow.innerHTML = [...Array(7)].map((_, i) => `<span>${new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(locale, { weekday: 'narrow', timeZone: 'UTC' })}</span>`).join('');

  function renderMonth() {
    if (!months.length) { title.textContent = ''; grid.innerHTML = `<p class="none">${L.noDates}</p>`; return; }
    const [y, m] = months[month].split('-').map(Number);
    title.textContent = cap(new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }));
    const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(); const lead = (first + 6) % 7; // semana empieza en lunes
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let html = '';
    for (let i = 0; i < lead; i++) html += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const k = key(y, m - 1, d); const ok = available.has(k);
      html += `<button type="button" class="d${ok ? ' ok' : ''}${k === day ? ' sel' : ''}" ${ok ? '' : 'disabled'} data-day="${k}" aria-label="${fmtDay(k)}">${d}</button>`;
    }
    grid.innerHTML = html;
    ($('.cal-prev', drawer) as HTMLButtonElement).disabled = month === 0;
    ($('.cal-next', drawer) as HTMLButtonElement).disabled = month >= months.length - 1;
  }
  function renderSlots() {
    if (!day) { lbl.textContent = L.pickDay; list.innerHTML = ''; return; }
    lbl.textContent = fmtDay(day);
    list.innerHTML = available.get(day)!.map((s) => {
      const local = sameTz ? '' : `<small>${fmtTime(s, localTz)} ${L.yourTime}</small>`;
      return `<button type="button" class="sl${slot && slot.getTime() === s.getTime() ? ' sel' : ''}" data-t="${s.toISOString()}">${fmtTime(s)}${local}</button>`;
    }).join('');
  }
  grid.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button.ok') as HTMLElement | null; if (!b) return;
    day = b.dataset.day!; slot = null; renderMonth(); renderSlots(); updateNext();
  });
  list.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button.sl') as HTMLElement | null; if (!b) return;
    slot = new Date(b.dataset.t!); renderSlots(); updateNext();
  });
  $('.cal-prev', drawer)!.addEventListener('click', () => { if (month > 0) { month--; renderMonth(); } });
  $('.cal-next', drawer)!.addEventListener('click', () => { if (month < months.length - 1) { month++; renderMonth(); } });

  // ---------- Pasos ----------
  const next = $<HTMLButtonElement>('.bk-next', drawer)!;
  function updateNext() { next.classList.toggle('off', !slot); next.setAttribute('aria-disabled', String(!slot)); }
  function step(n: number) {
    $$('.bk-step', drawer).forEach((s) => (s.hidden = s.dataset.step !== String(n)));
    $$('.bk-steps li', drawer).forEach((li, i) => li.classList.toggle('on', i < n));
    if (n === 2) fillConfirm();
    $('.dr-in', drawer)!.scrollTop = 0;
  }
  next.addEventListener('click', () => { if (slot) step(2); });
  $('.bk-back', drawer)!.addEventListener('click', () => step(1));

  const pay = $<HTMLAnchorElement>('.bk-pay', drawer)!, agree = $<HTMLInputElement>('#bk-agree', drawer)!;
  function whenText() { return `${fmtDay(day!)} · ${fmtTime(slot!)} · ${av.timezoneLabel}`; }
  function message() {
    const w = whenText();
    const when = lang === 'es' ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    return L.msg.replace('{name}', pkg.name).replace('{duration}', pkg.duration).replace('{price}', pkg.price).replace('{when}', when);
  }
  function fillConfirm() {
    $('.bk-slot', drawer)!.textContent = whenText();
    const wa = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(message())}`;
    const mail = `mailto:${D.email}?subject=${encodeURIComponent(`${L.mailSubject} · ${pkg.name}`)}&body=${encodeURIComponent(message() + '\n\n')}`;
    ($('.alt-wa', drawer) as HTMLAnchorElement).href = wa;
    ($('.alt-mail', drawer) as HTMLAnchorElement).href = mail;
    // Prioridad: 1) cobro automático con la API de Recurrente  2) link de pago manual  3) pedir por WhatsApp
    const live = apiEnabled || !!pkg.recurrenteUrl;
    pay.href = apiEnabled ? '#' : (pkg.recurrenteUrl || wa);
    pay.target = live ? '' : '_blank';
    pay.dataset.mode = apiEnabled ? 'api' : (pkg.recurrenteUrl ? 'link' : 'wa');
    $('span', pay)!.textContent = live ? L.pay.replace('{price}', pkg.price) : L.request;
    $('.secure', drawer)!.textContent = live ? (apiTest ? `${L.secure} · TEST` : L.secure) : L.soon;
    $('.alt', drawer)!.hidden = false;
    try { localStorage.setItem('cs-booking', JSON.stringify({ id: pkg.id, name: pkg.name, duration: pkg.duration, start: slot!.toISOString(), when: whenText(), mins: pkg.minutes })); } catch {}
    updatePay();
  }
  function updatePay() { pay.classList.toggle('off', !agree.checked); pay.setAttribute('aria-disabled', String(!agree.checked)); }
  agree.addEventListener('change', updatePay);
  pay.addEventListener('click', async (e) => {
    if (!agree.checked) { e.preventDefault(); const l = agree.closest('label')!; l.classList.add('shake'); setTimeout(() => l.classList.remove('shake'), 500); agree.focus(); return; }
    if (pay.dataset.mode !== 'api') return;
    e.preventDefault();
    const label = $('span', pay)!; const old = label.textContent;
    label.textContent = L.loading; pay.classList.add('off');
    try {
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pkg: pkg.id, start: slot!.toISOString(), when: whenText(), lang }) });
      const d = await r.json();
      if (d.url) { location.href = d.url; return; }
      throw new Error('no url');
    } catch {
      label.textContent = old; pay.classList.remove('off');
      $('.secure', drawer)!.textContent = L.payError;
    }
  });

  // ---------- Abrir / cerrar ----------
  $$('[data-book]').forEach((b) => b.addEventListener('click', () => {
    pkg = D.packages.find((p: any) => p.id === b.dataset.book); if (!pkg) return;
    $('.bk-name', drawer)!.textContent = pkg.name;
    $('.bk-dur', drawer)!.textContent = pkg.duration;
    $('.bk-price', drawer)!.textContent = `$${pkg.price} USD`;
    const ul = $('.bk-inc', drawer)!; ul.innerHTML = ''; pkg.includes.forEach((i: string) => { const li = document.createElement('li'); li.textContent = i; ul.appendChild(li); });
    agree.checked = false; day = null; slot = null; month = 0;
    renderMonth(); renderSlots(); updateNext(); step(1);
    $('.tz-local', drawer)!.textContent = sameTz ? '' : ` · ${L.localNote}`;
    drawer.showModal(); document.documentElement.style.overflow = 'hidden';
  }));
  const close = () => { drawer.close(); document.documentElement.style.overflow = ''; };
  drawer.addEventListener('click', (e) => { if (e.target === drawer || (e.target as HTMLElement).closest('[data-close]')) close(); });
  drawer.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
}
