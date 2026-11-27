const ICONS = /*ICONS*/{};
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
