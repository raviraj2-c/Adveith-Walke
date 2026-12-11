/* Focus Forward Solutions · interactions (vanilla, no dependencies) */

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Header: solid on scroll, hide on scroll down ---------- */
function initHeader() {
  const header = $('[data-header]');
  const fab = $('[data-wa-fab]');
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const menuOpen = document.body.classList.contains('menu-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 2);
    if (y < lastY - 2) header.classList.remove('is-hidden');
    fab?.classList.toggle('is-hidden', y < 240 && document.body.dataset.page === 'home');
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const burger = $<HTMLButtonElement>('[data-burger]');
  const menu = $('[data-mobile-menu]');
  if (!burger || !menu) return;
  const set = (open: boolean) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
    } else {
      menu.classList.remove('is-open');
      setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700);
    }
  };
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { set(false); burger.focus(); } });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  window.matchMedia('(min-width: 1080px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/* ---------- Split headings into words for a staggered rise ---------- */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-line';
          const inner = document.createElement('span');
          inner.style.setProperty('--l', String(i++));
          inner.textContent = p;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== 'BR') {
        walk(child);
      }
    });
  };
  walk(el);
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const splits = $$('[data-split]');
  splits.forEach(splitWords);
  const targets = [...$$('[data-reveal]'), ...splits];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  targets.forEach((t) => io.observe(t));
}

/* ---------- Brand arrow: draw stroke when visible ---------- */
function initDraw() {
  const paths = $$<SVGPathElement>('[data-draw]');
  paths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = reduceMotion ? '0' : `${len}`;
    if (reduceMotion) p.closest('svg')?.classList.add('is-drawn');
  });
  if (reduceMotion) return;

  const scrubbed = paths.filter((p) => p.closest('[data-scrub]'));
  const once = paths.filter((p) => !p.closest('[data-scrub]'));

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const p = e.target as SVGPathElement;
    p.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.65,0,.35,1) .2s';
    p.style.strokeDashoffset = '0';
    setTimeout(() => p.closest('svg')?.classList.add('is-drawn'), 1900);
    io.unobserve(p);
  }), { threshold: 0.2 });
  once.forEach((p) => io.observe(p));

  if (scrubbed.length) {
    const onScroll = () => scrubbed.forEach((p) => {
      const box = (p.closest('[data-scrub]') as HTMLElement).getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (box.height + vh * 0.3)));
      const len = parseFloat(p.style.strokeDasharray);
      p.style.strokeDashoffset = String(len * (1 - prog));
      p.closest('svg')?.classList.toggle('is-drawn', prog > 0.96);
    });
    window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
    onScroll();
  }
}

/* ---------- Statement: words light up as you scroll ---------- */
function initStatement() {
  $$('[data-words]').forEach((el) => {
    const words: HTMLElement[] = [];
    const walk = (node: Node) => Array.from(node.childNodes).forEach((c) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (c.textContent ?? '').split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = p; words.push(s); frag.appendChild(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === Node.ELEMENT_NODE) walk(c);
    });
    walk(el);
    if (reduceMotion) { words.forEach((w) => w.classList.add('is-on')); return; }
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.25)));
      const n = Math.round(prog * words.length);
      words.forEach((w, i) => w.classList.toggle('is-on', i < n));
    };
    window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    update();
  });
}

/* ---------- Parallax ---------- */
function initParallax() {
  if (reduceMotion) return;
  const items = $$('[data-parallax]');
  if (!items.length) return;
  const update = () => items.forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.1');
    const r = el.parentElement!.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------- Service rows: floating preview follows the cursor ---------- */
function initServiceFloat() {
  const list = $('[data-svc-list]');
  const float = $('[data-svc-float]');
  if (!list || !float || !finePointer) return;
  const imgs = $$<HTMLImageElement>('img', float);
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.14; cy += (y - cy) * 0.14;
    float.style.left = `${cx}px`; float.style.top = `${cy}px`;
    raf = requestAnimationFrame(loop);
  };
  list.addEventListener('mousemove', (e) => { x = e.clientX + 40; y = e.clientY; });
  $$('[data-svc-row]', list).forEach((row, i) => {
    row.addEventListener('mouseenter', (e) => {
      if (!raf) { cx = x = (e as MouseEvent).clientX + 40; cy = y = (e as MouseEvent).clientY; loop(); }
      imgs.forEach((im, j) => im.classList.toggle('is-active', i === j));
      float.classList.add('is-on');
    });
  });
  list.addEventListener('mouseleave', () => { float.classList.remove('is-on'); cancelAnimationFrame(raf); raf = 0; });
}

/* ---------- Magnetic buttons + cursor ---------- */
function initPointer() {
  if (!finePointer || reduceMotion) return;
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.18;
      const dy = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
  const dot = $('[data-cursor]');
  if (!dot) return;
  let x = -100, y = -100, cx = -100, cy = -100;
  window.addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; dot.classList.add('is-on'); }, { passive: true });
  document.addEventListener('mouseleave', () => dot.classList.remove('is-on'));
  const loop = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; dot.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('mouseover', (e) => {
    const t = (e.target as Element).closest('a, button, [role="button"], label, summary, .tile');
    dot.classList.toggle('is-hover', !!t);
  });
}

/* ---------- Drag-to-scroll image strips ---------- */
function initStrips() {
  $$('[data-strip]').forEach((strip) => {
    let down = false, startX = 0, startScroll = 0, moved = false;
    strip.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startScroll = strip.scrollLeft; strip.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true;
      strip.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => { down = false; strip.classList.remove('is-dragging'); });
    strip.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  });
}

/* ---------- Gallery filters + lightbox ---------- */
function initGallery() {
  const grid = $('[data-gallery]');
  if (!grid) return;
  const tiles = $$<HTMLButtonElement>('.tile', grid);
  const filters = $$<HTMLButtonElement>('[data-filter]');
  filters.forEach((btn) => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter!;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    tiles.forEach((t) => t.classList.toggle('is-hidden', cat !== 'all' && t.dataset.cat !== cat));
  }));

  const lb = $('[data-lightbox]');
  if (!lb) return;
  const img = $<HTMLImageElement>('.lightbox__img', lb)!;
  const cap = $('.lightbox__cap', lb)!;
  let idx = 0;
  let lastFocus: HTMLElement | null = null;
  const visible = () => tiles.filter((t) => !t.classList.contains('is-hidden'));
  const show = (i: number) => {
    const list = visible();
    idx = (i + list.length) % list.length;
    const t = list[idx];
    img.src = t.dataset.full!;
    img.alt = t.querySelector('img')?.alt ?? '';
    cap.innerHTML = `${t.dataset.caption}<span>${idx + 1} / ${list.length}</span>`;
  };
  const open = (t: HTMLButtonElement) => {
    lastFocus = t;
    show(visible().indexOf(t));
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $<HTMLButtonElement>('.lightbox__close', lb)?.focus();
  };
  const close = () => {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus();
  };
  tiles.forEach((t) => t.addEventListener('click', () => open(t)));
  $('.lightbox__close', lb)?.addEventListener('click', close);
  $('.lightbox__prev', lb)?.addEventListener('click', () => show(idx - 1));
  $('.lightbox__next', lb)?.addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
}

/* ---------- Contact tabs ---------- */
function initTabs() {
  const tabs = $('[data-tabs]');
  if (!tabs) return;
  const buttons = $$<HTMLButtonElement>('[role="tab"]', tabs);
  const activate = (i: number, focus = false) => {
    buttons.forEach((b, j) => {
      b.setAttribute('aria-selected', String(i === j));
      b.tabIndex = i === j ? 0 : -1;
      const panel = document.getElementById(b.getAttribute('aria-controls')!);
      if (panel) panel.hidden = i !== j;
    });
    tabs.dataset.active = String(i);
    if (focus) buttons[i].focus();
  };
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => activate(i));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') activate((i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length, true);
    });
  });
  const fromHash = () => { if (location.hash === '#book') activate(1); else if (location.hash === '#message') activate(0); };
  fromHash();
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href$="#book"]');
    if (a && a.pathname === location.pathname) activate(1);
  });
}

/* ---------- Forms (contact + booking) ---------- */
type Payload = Record<string, string>;

const pad = (n: number) => String(n).padStart(2, '0');
const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const prettyDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function validate(form: HTMLFormElement) {
  let firstBad: HTMLElement | null = null;
  $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea', form).forEach((f) => {
    if (f.type === 'radio' || f.classList.contains('hp') || f.name === '_gotcha') return;
    const field = f.closest('.field');
    const err = field?.querySelector('.field__err');
    let msg = '';
    const v = f.value.trim();
    if (f.required && !v) msg = 'This field is required.';
    else if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Please enter a valid email address.';
    else if (v && f.type === 'tel' && v.replace(/\D/g, '').length < 10) msg = 'Please enter a valid phone number.';
    else if (v && f.type === 'date') {
      const d = new Date(`${v}T00:00:00`);
      if (f.min && v < f.min) msg = 'Please choose a future date.';
      else if (d.getDay() === 0) msg = 'We are closed on Sundays. Please pick another day.';
    }
    field?.classList.toggle('has-error', !!msg);
    if (err) err.textContent = msg;
    f.setAttribute('aria-invalid', String(!!msg));
    if (msg && !firstBad) firstBad = f;
  });
  $$<HTMLFieldSetElement>('fieldset[data-required]', form).forEach((fs) => {
    const ok = !!fs.querySelector('input:checked');
    fs.classList.toggle('has-error', !ok);
    const err = fs.querySelector('.field__err');
    if (err) err.textContent = ok ? '' : 'Please choose one option.';
    if (!ok && !firstBad) firstBad = fs.querySelector('input');
  });
  (firstBad as HTMLElement | null)?.focus();
  return !firstBad;
}

function toWhatsAppText(kind: string, data: Payload) {
  const lines = [kind === 'booking' ? '*Appointment request*' : '*New enquiry*', ''];
  const labels: Record<string, string> = {
    name: 'Name', designation: 'Designation', institution: 'Institution', email: 'Email', phone: 'Phone',
    service: 'Interested in', students: 'Approx. students', date: 'Preferred date', time: 'Preferred time',
    mode: 'Meeting mode', message: 'Message',
  };
  Object.entries(labels).forEach(([k, label]) => {
    if (!data[k]) return;
    lines.push(`${label}: ${k === 'date' ? prettyDate(data[k]) : data[k]}`);
  });
  return lines.join('\n');
}

function makeICS(data: Payload) {
  const [hStr, rest] = (data.time || '11:00 AM').split(':');
  let h = parseInt(hStr, 10);
  const m = parseInt(rest, 10) || 0;
  if (/PM/i.test(rest) && h !== 12) h += 12;
  if (/AM/i.test(rest) && h === 12) h = 0;
  // IST is UTC+05:30
  const start = new Date(`${data.date}T${pad(h)}:${pad(m)}:00+05:30`);
  const end = new Date(start.getTime() + 45 * 60000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Focus Forward Solutions//Booking//EN', 'BEGIN:VEVENT',
    `UID:${Date.now()}@focusforwardsolutions`, `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    'SUMMARY:Consultation with Focus Forward Solutions (tentative)',
    `DESCRIPTION:${(data.service || 'Programme consultation')} · ${data.mode || ''}. We will confirm this slot shortly.`,
    'STATUS:TENTATIVE', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
}

function initForms() {
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const max = new Date(); max.setDate(max.getDate() + 90);
  $$<HTMLInputElement>('input[type="date"]').forEach((d) => { d.min = toISODate(tomorrow); d.max = toISODate(max); });

  // Preselect service from ?service=slug
  const qs = new URLSearchParams(location.search).get('service');
  if (qs) $$<HTMLSelectElement>('select[name="service"]').forEach((s) => {
    const opt = Array.from(s.options).find((o) => o.dataset.slug === qs);
    if (opt) s.value = opt.value;
  });

  $$<HTMLFormElement>('form[data-form]').forEach((form) => {
    const kind = form.dataset.form!;
    const success = form.parentElement!.querySelector<HTMLElement>('[data-success]');
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const endpoint = form.dataset.endpoint || '';
    const wa = form.dataset.whatsapp || '';

    form.addEventListener('input', (e) => {
      const f = (e.target as HTMLElement).closest('.field');
      if (f?.classList.contains('has-error')) { f.classList.remove('has-error'); const err = f.querySelector('.field__err'); if (err) err.textContent = ''; }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const fd = new FormData(form);
      if (fd.get('_gotcha')) return; // spam honeypot
      const data: Payload = {};
      fd.forEach((v, k) => { if (k !== '_gotcha') data[k] = String(v).trim(); });
      data.type = kind === 'booking' ? 'Appointment request' : 'Contact enquiry';
      data.page = location.href;

      submit.classList.add('is-loading');
      let delivered = false;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...data, _subject: `${data.type} from ${data.name}` }),
          });
          delivered = res.ok;
        } catch { delivered = false; }
      }
      submit.classList.remove('is-loading');

      const waUrl = `https://wa.me/${wa}?text=${encodeURIComponent(toWhatsAppText(kind, data))}`;
      if (!delivered) window.open(waUrl, '_blank', 'noopener');

      if (success) {
        const note = success.querySelector('[data-success-note]');
        if (note) note.textContent = delivered
          ? (kind === 'booking'
            ? `Thank you, ${data.name.split(' ')[0]}. We have received your request for ${prettyDate(data.date)} at ${data.time} and will confirm the slot by email or phone.`
            : `Thank you, ${data.name.split(' ')[0]}. Our team will get back to you within one working day.`)
          : `We have opened WhatsApp with your details filled in. Just press send and our team will respond shortly.`;
        const waLink = success.querySelector<HTMLAnchorElement>('[data-success-wa]');
        if (waLink) waLink.href = waUrl;
        const ics = success.querySelector<HTMLAnchorElement>('[data-ics]');
        if (ics && data.date) { ics.href = makeICS(data); ics.download = 'focus-forward-consultation.ics'; }
        form.hidden = true;
        success.classList.add('is-on');
        success.setAttribute('tabindex', '-1');
        success.focus();
      }
    });

    success?.querySelector('[data-reset]')?.addEventListener('click', () => {
      form.reset(); form.hidden = false; success.classList.remove('is-on'); form.querySelector<HTMLElement>('input')?.focus();
    });
  });
}

/* ---------- Misc ---------- */
function initMisc() {
  $('[data-to-top]')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
}

initHeader();
initMenu();
initReveal();
initDraw();
initStatement();
initParallax();
initServiceFloat();
initPointer();
initStrips();
initGallery();
initTabs();
initForms();
initMisc();
