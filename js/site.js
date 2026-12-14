// Entry point. Theme, download, copy, hide demo, context and keys, provider logos, legal dialogs, theme card, reveal.
// Field and diagrams are imported below.
import { reveal } from '../assets/snippets/motion.js';
import { setListening } from './field.js';
import { initDiagrams } from './diagrams.js';
import { track, trackSections } from './analytics.js';

trackSections();

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) root.classList.add('motion');

// Theme: data-theme is set before paint by the inline head script. Toggle updates the label.
const themeToggle = document.querySelector('[data-theme-toggle]');
const themeLabel = () => {
  themeToggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
};
themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: keep the choice for this page only */ }
  themeLabel();
  track('theme_toggled', { theme: next });
});
themeLabel();

// Copy the SHA-256. "Copied" shows for 2 seconds and is announced by the live region.
const copyBtn = document.querySelector('[data-copy]');
const live = document.querySelector('[data-live]');
let copyTimer = 0;
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.copy);
  } catch (e) {
    live.textContent = 'Copy failed. Select the hash to copy it.';
    return;
  }
  clearTimeout(copyTimer);
  copyBtn.textContent = 'Copied';
  live.textContent = 'Copied';
  copyTimer = setTimeout(() => {
    copyBtn.textContent = 'Copy';
    live.textContent = '';
  }, 2000);
});

// Hide demo: the button and Ctrl+B toggle the overlay. Ctrl+B only works while this section is in view.
// Each toggle presses the keycaps for 120ms.
const hideSection = document.getElementById('hide');
const demo = document.querySelector('[data-demo]');
const hideBtn = document.querySelector('[data-hide-toggle]');
const hideCaption = document.querySelector('[data-hide-caption]');
const keys = document.querySelector('[data-keys]');
let hidden = false;
let hideInView = false;
let pressTimer = 0;
const setHidden = on => {
  hidden = on;
  demo.classList.toggle('is-hidden', on);
  hideBtn.setAttribute('aria-pressed', String(on));
  hideCaption.textContent = on ? 'Overlay hidden. Press Ctrl+B to show it.' : 'Overlay shown. Press Ctrl+B to hide it.';
  keys.classList.add('is-pressed');
  clearTimeout(pressTimer);
  pressTimer = setTimeout(() => keys.classList.remove('is-pressed'), 120);
};
hideBtn.addEventListener('click', () => setHidden(!hidden));
addEventListener('keydown', e => {
  if (hideInView && e.ctrlKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === 'b') {
    e.preventDefault();
    setHidden(!hidden);
  }
});
new IntersectionObserver(es => { hideInView = es[0].isIntersecting; }, { threshold: 0.3 }).observe(hideSection);

// Listening state: the hero overlay is "Listening", so the field pulse runs while the hero is on screen.
new IntersectionObserver(es => setListening(es[0].isIntersecting), { threshold: 0.2 })
  .observe(document.querySelector('.hero'));

// Context and keys: a stacked card switcher. The front card is full size; the back card is offset, scaled and dimmed.
// On switch the incoming card takes z-index 2 at once and travels over the front card to the front position, while the
// outgoing card (z-index 1) tucks back to its offset. Both run 520ms on the same ease. Reduced motion: instant swap.
const ctx = document.querySelector('[data-ctx]');
const ctxTabs = [...ctx.querySelectorAll('[data-ctx-tab]')];
const ctxCards = [...ctx.querySelectorAll('[data-card]')];
const ctxHeads = [...ctx.querySelectorAll('[data-head]')];
const ctxStack = ctx.querySelector('[data-stack]');
const EASE = 'cubic-bezier(0.22,1,0.36,1)';
let ctxActive = 0;
const setZ = () => ctxCards.forEach((c, k) => { c.style.zIndex = k === ctxActive ? 2 : 1; });
const ctxOffsets = () => {
  const s = getComputedStyle(ctxStack);
  return [parseFloat(s.getPropertyValue('--ox')), parseFloat(s.getPropertyValue('--oy'))];
};
const showCtx = i => {
  if (i === ctxActive) return;
  const from = ctxCards[ctxActive];
  const to = ctxCards[i];
  const [ox, oy] = ctxOffsets();
  ctxActive = i;
  setZ();
  ctxTabs.forEach((t, k) => {
    t.setAttribute('aria-selected', String(k === i));
    t.tabIndex = k === i ? 0 : -1;
  });
  ctxCards.forEach((c, k) => {
    c.classList.toggle('is-front', k === i);
    c.classList.toggle('is-back', k !== i);
    c.setAttribute('aria-hidden', String(k !== i));
  });
  ctxHeads.forEach((h, k) => {
    h.hidden = k !== i;
    h.classList.remove('is-entering');
    if (k === i) {
      void h.offsetWidth; // restart the rise
      h.classList.add('is-entering');
    }
  });
  if (reduce) return;
  to.animate([
    { transform: `translate(${ox}px,${oy}px) scale(.95)`, opacity: .7, filter: 'brightness(.8)' },
    { transform: 'translate(0,0) scale(1)', opacity: 1, filter: 'brightness(1)' },
  ], { duration: 520, easing: EASE });
  from.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1, filter: 'brightness(1)' },
    { transform: `translate(${ox}px,${oy}px) scale(.95)`, opacity: .7, filter: 'brightness(.8)' },
  ], { duration: 520, easing: EASE });
};
ctxTabs.forEach((t, i) => {
  t.addEventListener('click', () => showCtx(i));
  t.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + ctxTabs.length) % ctxTabs.length;
    showCtx(n);
    ctxTabs[n].focus();
  });
});
ctxCards.forEach((c, i) => c.addEventListener('click', () => showCtx(i)));
setZ();

// Provider logos: in motion, each row loops a set of its logos. Sets are copied until one loop covers the
// widest row (1200px), so the loop never shows a gap. Without motion the logos wrap in one static row.
if (!reduce) document.querySelectorAll('.mq-row').forEach(row => {
  const set = row.querySelector('.mq-set');
  const run = row.querySelector('.mq-run');
  const n = Math.ceil(1200 / set.offsetWidth);
  for (let i = 1; i < 2 * n; i++) {
    const copy = set.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    run.append(copy);
  }
});

// Privacy, Terms and Release notes: native modal dialogs. Focus returns to the button that opened each one.
// Release notes are read from assets/release-notes.json the first time the dialog opens, then built with DOM calls.
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
let notesReq = null;
const showNotes = async dlg => {
  const box = dlg.querySelector('[data-notes]');
  if (box.dataset.ready) return;
  box.dataset.ready = '1';
  try {
    notesReq ??= fetch('assets/release-notes.json').then(r => r.json());
    const { releases } = await notesReq;
    for (const r of releases) {
      const sec = el('section', 'rn');
      const head = el('h3', 'rn-ver', r.version);
      if (r.date) head.append(' ', el('span', 'rn-date', r.date));
      sec.append(head);
      for (const g of r.groups) {
        sec.append(el('h4', 'rn-group', g.name));
        const list = el('ul', 'rn-list');
        for (const b of g.bullets) {
          const li = el('li', '', b.title);
          if (b.body) li.append(el('p', 'rn-body', b.body));
          list.append(li);
        }
        sec.append(list);
      }
      box.append(sec);
    }
  } catch (e) {
    box.dataset.ready = '';
    box.append(el('p', '', 'Release notes could not be loaded. Try again in a moment.'));
  }
};
document.querySelectorAll('[data-legal]').forEach(b => {
  const dlg = document.getElementById(b.dataset.legal);
  b.addEventListener('click', () => {
    if (dlg.id === 'release-notes') showNotes(dlg);
    dlg.showModal();
  });
  dlg.addEventListener('close', () => b.focus());
});
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));

// Theme card: the Dark and Light buttons set data-theme on the card. Its tokens and colours follow.
const themeCard = document.querySelector('[data-theme-card]');
const segBtns = [...document.querySelectorAll('[data-set-theme]')];
segBtns.forEach(b => b.addEventListener('click', () => {
  themeCard.dataset.theme = b.dataset.setTheme;
  segBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));

// Who it is for: each case card rises 12px and fades in once, 80ms apart (--d is set per card in index.html).
// CSS holds the cards hidden until .is-in, and only under html.motion.
if (!reduce) {
  const caseIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    caseIO.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.case').forEach(c => caseIO.observe(c));
}

reveal();
initDiagrams(!reduce);

// Email gate: every "Download for Windows" button opens a modal first. The installer only starts after a valid email.
// For now the email is kept in localStorage and sent to GATE_ENDPOINT when one is set (JSON body {app, email, version}; see docs/google-sheet-collector.gs).
// Without a backend the download still proceeds, so set GATE_ENDPOINT before launch to actually collect addresses.
const GATE_APP = 'Whisperly'; // app name written to the sheet's App column
const GATE_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx__-hAHHQlaR45myoH3aiaalpye0yVVVR6P9Ulio17tnbLQ48ccUpOGYlZ4m3ZNLwF/exec';
const gate = document.getElementById('email-gate');
const gateForm = gate.querySelector('[data-gate-form]');
const gateEmail = gate.querySelector('[data-gate-email]');
const gateError = gate.querySelector('[data-gate-error]');
const gateSubmit = gate.querySelector('[data-gate-submit]');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let gateUrl = '';
let gateOpener = null;
document.querySelectorAll('[data-download]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    gateUrl = a.dataset.download;
    track('download_clicked', { location: a.closest('section')?.id || 'header' });
    gateOpener = a;
    gateError.textContent = '';
    gateEmail.removeAttribute('aria-invalid');
    try { gateEmail.value = localStorage.getItem('whisperly-email') || ''; } catch (err) { /* storage blocked */ }
    gate.showModal();
    gateEmail.focus();
  });
});
gate.addEventListener('close', () => gateOpener?.focus());
gate.addEventListener('cancel', () => track('download_gate_dismissed'));
gateEmail.addEventListener('input', () => {
  gateError.textContent = '';
  gateEmail.removeAttribute('aria-invalid');
});
gateForm.addEventListener('submit', async e => {
  e.preventDefault();
  const email = gateEmail.value.trim();
  if (!EMAIL_RE.test(email)) {
    gateEmail.setAttribute('aria-invalid', 'true');
    track('download_email_invalid');
    gateError.textContent = email ? 'Enter a valid email address, like you@company.com.' : 'Email is required to download.';
    gateEmail.focus();
    return;
  }
  gateSubmit.disabled = true;
  track('download_started', { version: '3.3.0' });
  try { localStorage.setItem('whisperly-email', email); } catch (err) { /* storage blocked */ }
  if (GATE_ENDPOINT) {
    try {
      // Apps Script web apps send no CORS headers, so use a no-cors text/plain POST (no preflight). The response is unreadable by design.
      await fetch(GATE_ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ app: GATE_APP, email, version: '3.3.0' }) });
    } catch (err) { /* do not block the download if the endpoint is unreachable */ }
  }
  gateSubmit.disabled = false;
  const link = document.createElement('a');
  link.href = gateUrl;
  link.download = '';
  document.body.append(link);
  link.click();
  link.remove();
  gate.close();
});
