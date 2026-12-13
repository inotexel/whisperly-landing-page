// Diagrams: signal chain, overlay callouts, modes list with flow strip, hero signal, how-it-works progress.
const WIDE = matchMedia('(min-width: 960px)');
const NS = 'http://www.w3.org/2000/svg';
const svgEl = name => document.createElementNS(NS, name);

export function initDiagrams(motion) {
  chain(motion);
  anatomy(motion);
  modes(motion);
  hero(motion);
  timeline();
  startWidget();
}

// Signal chain. SVG beziers join each node's edge midpoints: right to left (desktop), bottom to top (mobile).
// Geometry is measured from the box and redrawn on resize. With motion, each line draws and an amber dot runs
// along it. The sequence replays on every scroll-in and resets when the diagram leaves the view.
function chain(motion) {
  const box = document.querySelector('[data-chain]');
  const nodes = [...box.querySelectorAll('.node')];
  const svg = box.querySelector('.chain-svg');
  const out = document.querySelector('[data-caption-out]');
  const select = i => {
    nodes.forEach((n, k) => n.setAttribute('aria-pressed', String(k === i)));
    out.textContent = nodes[i].dataset.caption;
  };
  nodes.forEach((n, i) => n.addEventListener('click', () => select(i)));

  const paths = nodes.slice(1).map(() => {
    const p = svgEl('path');
    p.setAttribute('pathLength', '1');
    svg.appendChild(p);
    return p;
  });
  const dot = svgEl('circle');
  dot.setAttribute('r', '4');
  dot.setAttribute('class', 'pulse');
  svg.appendChild(dot);

  const layout = () => {
    const B = box.getBoundingClientRect();
    const wide = WIDE.matches;
    paths.forEach((p, i) => {
      const a = nodes[i].getBoundingClientRect();
      const b = nodes[i + 1].getBoundingClientRect();
      let d;
      if (wide) {
        const x1 = a.right - B.left;
        const y1 = a.top + a.height / 2 - B.top;
        const x2 = b.left - B.left;
        const y2 = b.top + b.height / 2 - B.top;
        const k = (x2 - x1) / 2;
        d = `M${x1} ${y1}C${x1 + k} ${y1} ${x2 - k} ${y2} ${x2} ${y2}`;
      } else {
        const x1 = a.left + a.width / 2 - B.left;
        const y1 = a.bottom - B.top;
        const x2 = b.left + b.width / 2 - B.left;
        const y2 = b.top - B.top;
        const k = (y2 - y1) / 2;
        d = `M${x1} ${y1}C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`;
      }
      p.setAttribute('d', d);
    });
  };
  new ResizeObserver(layout).observe(box);
  layout();

  if (!motion) return;
  let run = 0;
  const play = () => {
    const id = ++run;
    let i = 0;
    const next = () => {
      if (id !== run) return;
      if (i >= paths.length) {
        dot.style.opacity = 0;
        return;
      }
      const p = paths[i++];
      const len = p.getTotalLength();
      const t0 = performance.now();
      p.classList.add('is-on');
      dot.style.opacity = 1;
      const tick = now => {
        if (id !== run) return;
        const f = Math.min((now - t0) / 520, 1);
        const pt = p.getPointAtLength(f * len);
        dot.setAttribute('cx', pt.x);
        dot.setAttribute('cy', pt.y);
        if (f < 1) requestAnimationFrame(tick);
        else setTimeout(next, 120);
      };
      requestAnimationFrame(tick);
    };
    next();
  };
  const reset = () => {
    run++;
    paths.forEach(p => p.classList.remove('is-on'));
    dot.style.opacity = 0;
  };
  new IntersectionObserver(es => {
    if (es[0].intersectionRatio >= 0.4) play();
    else reset();
  }, { threshold: 0.4 }).observe(box);
}

// Overlay callouts. Each label dot joins its HUD part with a bezier drawn above the card, ending on the target's
// edge midpoint (for chips, the last chip). A small dot marks the end. Labels sit outside the card; the offsets
// spread them so the curves read. Redrawn on resize. With motion, lines draw and labels fade in on scroll-in,
// and reset when the diagram leaves the view.
const LABEL_OFFSET = { status: -30, transcript: 26, ask: 24, answer: -22, chips: 22 };
function anatomy(motion) {
  const anat = document.querySelector('[data-anat]');
  const lines = anat.querySelector('.anat-lines');
  const callouts = [...anat.querySelectorAll('.callout')];

  const layout = () => {
    if (innerWidth < 960) {
      anat.classList.remove('is-ready');
      return;
    }
    anat.classList.add('is-ready');
    const B = anat.getBoundingClientRect();
    lines.textContent = '';
    for (const c of callouts) {
      const key = c.dataset.for;
      const box = anat.querySelector(`[data-part="${key}"]`);
      const bb = box.getBoundingClientRect();
      c.style.top = `${bb.top + bb.height / 2 - B.top + LABEL_OFFSET[key] - c.offsetHeight / 2}px`;

      // The line lands on the edge midpoint of the target. For chips that is the last chip, not the whole row.
      const t = (key === 'chips' ? box.lastElementChild : box).getBoundingClientRect();
      const dot = c.querySelector('.num').getBoundingClientRect();
      const left = c.classList.contains('l');
      const sx = left ? dot.right - B.left : dot.left - B.left;
      const sy = dot.top + dot.height / 2 - B.top;
      const ex = left ? t.left - B.left : t.right - B.left;
      const ey = t.top + t.height / 2 - B.top;
      const mx = (sx + ex) / 2;
      const p = svgEl('path');
      p.setAttribute('d', `M${sx} ${sy}C${mx} ${sy} ${mx} ${ey} ${ex} ${ey}`);
      p.setAttribute('pathLength', '1');
      const end = svgEl('circle');
      end.setAttribute('class', 'anat-end');
      end.setAttribute('r', '2');
      end.setAttribute('cx', ex);
      end.setAttribute('cy', ey);
      lines.append(p, end);
    }
  };
  new ResizeObserver(layout).observe(anat);
  layout();

  if (!motion) return;
  new IntersectionObserver(es => {
    anat.classList.toggle('is-drawn', es[0].intersectionRatio >= 0.3);
  }, { threshold: 0.3 }).observe(anat);
}

// Modes: the list picks a mode. The part tabs (Context, Prompt, Sample output) pick one part of its text in one panel.
// A switch fades the panel out and in (125ms each). The flow strip replays on a mode change: Transcript, then Prompt,
// then Answer, and the line grows to the active dot. Arrow keys move selection. Reduced motion jumps to the final state.
function modes(motion) {
  const root = document.querySelector('[data-modes]');
  const tabs = [...root.querySelectorAll('.mode-list [role=tab]')];
  const parts = [...root.querySelectorAll('.mode-seg [role=tab]')];
  const panel = document.getElementById('mode-panel');
  const nameEl = panel.closest('.mode-card').querySelector('[data-mode-name]');
  const line = root.querySelector('.flow-line');
  const nodes = [...root.querySelectorAll('.flow-node')];
  const PART_KEYS = ['ctx', 'prompt', 'output'];
  let mode = 0;
  let part = 0;
  let timers = [];
  let swapTimer = 0;

  const setActive = (list, i) => list.forEach((t, k) => {
    t.setAttribute('aria-selected', String(k === i));
    t.tabIndex = k === i ? 0 : -1;
  });
  const fill = () => {
    const src = document.getElementById(`mode-src-${mode}`);
    panel.replaceChildren(src.content.querySelector(`[data-slot="${PART_KEYS[part]}"]`).cloneNode(true));
    panel.setAttribute('aria-labelledby', parts[part].id);
    nameEl.textContent = tabs[mode].querySelector('.mode-row-name').textContent;
  };
  const swap = () => {
    if (!motion) return fill();
    clearTimeout(swapTimer);
    panel.classList.add('is-swap');
    swapTimer = setTimeout(() => {
      fill();
      panel.classList.remove('is-swap');
    }, 125);
  };
  const light = i => nodes.forEach((n, k) => n.classList.toggle('is-active', k === i));
  const setLine = i => { line.style.transform = `scaleX(${i / 2})`; };
  const flow = () => {
    timers.forEach(clearTimeout);
    timers = [];
    if (!motion) { light(2); setLine(2); return; }
    light(0);
    setLine(0);
    timers = [
      setTimeout(() => { light(1); setLine(1); }, 200),
      setTimeout(() => { light(2); setLine(2); }, 400),
    ];
  };
  const selectMode = (i, focus) => {
    mode = i;
    setActive(tabs, i);
    flow();
    swap();
    if (focus) tabs[i].focus();
  };
  const selectPart = (i, focus) => {
    part = i;
    setActive(parts, i);
    swap();
    if (focus) parts[i].focus();
  };
  const keyNav = (list, pick) => list.forEach((t, i) => t.addEventListener('keydown', e => {
    let n = null;
    if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = list.length - 1;
    else {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (step) n = (i + step + list.length) % list.length;
    }
    if (n === null) return;
    e.preventDefault();
    pick(n, true);
  }));

  tabs.forEach((t, i) => t.addEventListener('click', () => selectMode(i, false)));
  parts.forEach((t, i) => t.addEventListener('click', () => selectPart(i, false)));
  keyNav(tabs, selectMode);
  keyNav(parts, selectPart);

  // Initial state is static: the panel holds mode 1 part Context, the flow shows its final step.
  nodes[2].classList.add('is-active');
  setLine(2);
}

// Hero signal: transcript types word by word, bars keep moving, the suggestion slides up and types,
// Clarify pulses once. Action runs about 9s, then a 2s pause. Opacity and transform only.
function hero(motion) {
  const root = document.querySelector('[data-signal]');
  if (!motion || !root) return;
  const LOOP = 11000;
  const OUT = 9000;
  const RESET = 9500;
  const words = [...root.querySelectorAll('.sig-q .w')];
  const answer = [...root.querySelectorAll('.sig-answer .w')];
  const card = root.querySelector('[data-card]');
  const clarify = root.querySelector('[data-clarify]');
  const fades = [root.querySelector('.sig-q'), card];
  root.classList.add('is-live');

  const at = (ms, fn) => setTimeout(fn, ms);
  const run = () => {
    fades.forEach(f => f.classList.remove('is-out'));
    words.forEach((w, i) => at(300 + i * 280, () => w.classList.add('on')));
    at(2900, () => card.classList.add('on'));
    answer.forEach((w, i) => at(3500 + i * 240, () => w.classList.add('on')));
    at(6200, () => clarify.classList.add('pulse'));
    at(OUT, () => fades.forEach(f => f.classList.add('is-out')));
    at(RESET, () => {
      words.forEach(w => w.classList.remove('on'));
      answer.forEach(w => w.classList.remove('on'));
      card.classList.remove('on');
      clarify.classList.remove('pulse');
    });
  };
  run();
  setInterval(run, LOOP);
}

// Start widget: three callouts sit above the widget, each centred over its part, with a 1px line down to the part's top
// edge. Hover or focus on a callout turns on that part's amber ring. Measured like the overlay callouts, on resize. Below
// 960px the callouts stack as a list under the widget and no lines are drawn.
function startWidget() {
  const show = document.querySelector('[data-sw-show]');
  const lines = show.querySelector('.sw-lines');
  const callouts = [...show.querySelectorAll('.sw-callout')];
  const ring = c => show.querySelector(`.sw-ring[data-part="${c.dataset.state}"]`);

  const layout = () => {
    lines.textContent = '';
    if (innerWidth < 960) {
      show.classList.remove('is-ready');
      return;
    }
    show.classList.add('is-ready');
    const B = show.getBoundingClientRect();
    for (const c of callouts) {
      const t = ring(c).getBoundingClientRect();
      const x = t.left + t.width / 2 - B.left;
      c.style.left = `${x}px`;
      const cb = c.getBoundingClientRect();
      const p = svgEl('path');
      p.setAttribute('d', `M${x} ${cb.bottom - B.top}V${t.top - B.top}`);
      const end = svgEl('circle');
      end.setAttribute('r', '2');
      end.setAttribute('cx', x);
      end.setAttribute('cy', t.top - B.top);
      lines.append(p, end);
    }
  };
  callouts.forEach(c => {
    const on = () => ring(c).classList.add('is-on');
    const off = () => ring(c).classList.remove('is-on');
    c.addEventListener('mouseenter', on);
    c.addEventListener('mouseleave', off);
    c.addEventListener('focus', on);
    c.addEventListener('blur', off);
  });
  new ResizeObserver(layout).observe(show);
  layout();
}

// How it works: the rail runs from the first tile centre to the current step's tile centre.
// Tile centres are measured, so the rail and the progress stay on the icons at any width.
function timeline() {
  const box = document.querySelector('[data-timeline]');
  const rail = box.querySelector('.rail');
  const fill = box.querySelector('.rail-fill');
  const steps = [...box.querySelectorAll('.step')];
  let centres = [];
  let cur = 0;
  let queued = false;

  const draw = () => {
    fill.style.height = `${centres[cur] - centres[0]}px`;
    steps.forEach((s, i) => s.classList.toggle('is-current', i === cur));
  };
  const measure = () => {
    const T = box.getBoundingClientRect();
    centres = steps.map(s => {
      const t = s.querySelector('.tile').getBoundingClientRect();
      return t.top - T.top + t.height / 2;
    });
    rail.style.top = `${centres[0]}px`;
    rail.style.height = `${centres[centres.length - 1] - centres[0]}px`;
    draw();
  };
  const update = () => {
    queued = false;
    const line = innerHeight * 0.55;
    let next = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) next = i; });
    if (next !== cur) {
      cur = next;
      draw();
    }
  };
  new ResizeObserver(measure).observe(box);
  addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  measure();
  update();
}
