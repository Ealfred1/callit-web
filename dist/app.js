const ICONS = {"UserGroupIcon":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/></svg>","ChartLineData01Icon":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"/><path d=\"M5 20C5.43938 16.8438 7.67642 8.7643 10.4282 8.7643C12.3301 8.7643 12.8226 12.6353 14.6864 12.6353C17.8931 12.6353 17.4282 4 21 4\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/></svg>","BookOpen01Icon":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7.99978 3.5H6.60021C4.43183 3.5 3.34764 3.5 2.67399 4.17362C2.00034 4.84724 2.00029 5.93144 2.00021 8.09982L2 13.3998C1.99992 15.5684 1.99987 16.6526 2.67353 17.3263C3.34719 18 4.43146 18 6.6 18H8.95042C10.4329 18 11.7092 19.0464 11.9999 20.5V5.5C11.0556 4.24097 9.99989 3.5 7.99978 3.5Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M16.0001 3.5H17.3997C19.5681 3.5 20.6523 3.5 21.3259 4.17362C21.9996 4.84724 21.9996 5.93144 21.9997 8.09982L21.9999 13.3998C22 15.5684 22 16.6526 21.3264 17.3263C20.6527 18 19.5684 18 17.3999 18H15.0495C13.567 18 12.2907 19.0464 12 20.5V5.5C12.9443 4.24097 14 3.5 16.0001 3.5Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/></svg>"};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// header: bare at the top, solid pill after a short scroll
const hdr = $('#hdr');
const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// mobile menu
const menuBtn = $('#menuBtn'), sheet = $('#sheet');
const setMenu = (open) => {
  sheet.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn.addEventListener('click', () => setMenu(!sheet.classList.contains('open')));
$$('a', sheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));

// FAQ: one answer open at a time
const rows = $$('#faqList .q');
rows.forEach((row) => row.querySelector('button').addEventListener('click', () => {
  const was = row.dataset.open === 'true';
  rows.forEach((r) => { r.dataset.open = 'false'; r.querySelector('button').setAttribute('aria-expanded', 'false'); });
  if (!was) { row.dataset.open = 'true'; row.querySelector('button').setAttribute('aria-expanded', 'true'); }
}));

// funding tabs
const tabs = $$('.tab');
const select = (tab) => tabs.forEach((t) => {
  const on = t === tab;
  t.setAttribute('aria-selected', String(on));
  const p = document.getElementById(t.getAttribute('aria-controls'));
  p.hidden = !on;
  p.classList.toggle('on', on);
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      n.focus();
      select(n);
    }
  });
});

// truth page: odds in, article out
const range = $('#odds'), out = $('#oddsOut'), verdict = $('#verdict'), body = $('#docBody'), ev = $('#docEv');
let lastKey = '';
const render = () => {
  const v = +range.value;
  out.textContent = v + '%';
  range.style.setProperty('--v', ((v - range.min) / (range.max - range.min)) * 100 + '%');
  const yes = Math.round((412 * v) / 100), no = 412 - yes;
  const key = v < 30 ? 'low' : v > 70 ? 'high' : 'mid';
  const copy = {
    low: ['The market <mark>doubts</mark> it.', `Most of the money is on NO. Traders point to Ethereum's lead in staking and the lack of any ETF filing for SOL. At ${v}%, the crowd treats a flip by December as a long shot.`],
    mid: ['The market is <mark>divided</mark>.', `Money is split almost evenly. Some traders cite SOL's faster user growth, others point to ETH's deeper liquidity. At ${v}%, neither side has the edge, and a few large trades can move the price.`],
    high: ['The market <mark>expects</mark> it.', `Most of the money is on YES. Traders cite rising on-chain activity on Solana and steady inflows. At ${v}%, the crowd sees a flip by December as more likely than not.`],
  }[key];
  verdict.innerHTML = copy[0];
  body.textContent = copy[1];
  ev.innerHTML = `
    <li><i>${ICONS.UserGroupIcon}</i><span>$${yes}k staked on YES, $${no}k on NO</span></li>
    <li><i>${ICONS.ChartLineData01Icon}</i><span>Odds moved to ${v}% in the last hour</span></li>
    <li><i>${ICONS.BookOpen01Icon}</i><span>Resolves on Dec 31 from on-chain market cap data. Example market.</span></li>`;
  if (key !== lastKey) {
    [verdict, body].forEach((el) => { el.classList.remove('fade-swap'); void el.offsetWidth; el.classList.add('fade-swap'); });
    lastKey = key;
  }
};
range.addEventListener('input', render);
render();

// ───────── motion layer ─────────
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// split headings into words so each can arrive in turn
$$('[data-split]').forEach((el) => {
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.append(' '); return; }
        const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = tok; frag.append(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
  el.setAttribute('data-r-split', '');
});
// footer wordmark letters
$$('[data-mega]').forEach((el) => { const t = el.textContent; el.textContent = ''; [...t].forEach((c, i) => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = c; el.append(s); }); });
// stagger indices
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));
// count-up numbers
const countUp = (el) => {
  const end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
  const t0 = performance.now(), dur = 1600;
  const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('in');
  if (el.dataset.count) countUp(el);
  $$('[data-count]', el).forEach(countUp);
  io.unobserve(el);
}), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('[data-r], [data-stagger], [data-r-split], [data-mega], [data-count]').forEach((el) => io.observe(el));
// hero headline plays on load
requestAnimationFrame(() => $('.hero h1')?.classList.add('in'));

// truth page plays by itself until you touch the slider
if (!reduce) {
  let touched = false; const stop = () => { touched = true; };
  ['pointerdown', 'keydown', 'input'].forEach((ev) => range.addEventListener(ev, (e) => { if (e.isTrusted) stop(); }));
  const box = range.closest('.slider-box');
  let t0 = null, visible = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(box);
  const loop = (t) => {
    if (!touched) {
      if (visible) { if (t0 === null) t0 = t; const k = (Math.sin((t - t0) / 1800) + 1) / 2; const v = Math.round(14 + k * 72); if (+range.value !== v) { range.value = v; render(); } }
      requestAnimationFrame(loop);
    }
  };
  requestAnimationFrame(loop);
}
