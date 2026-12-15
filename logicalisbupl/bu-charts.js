'use strict';
/* ═══════════════════════════════════════════════════════════════
   CHARTS · helpers UI, barras rotadas Folio y gráficos D3/SVG
   ═══════════════════════════════════════════════════════════════ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const C = {
  real: 'var(--violet)',
  tgt:  'var(--vermilion)',
  py:   'var(--ink-3)',
  grid: 'var(--chart-grid)',
  axis: 'var(--chart-axis)',
  pos:  'var(--pos)',
  neg:  'var(--neg)',
  amb:  'var(--amb)',
  blue: 'var(--vermilion)',
  purple: 'var(--magenta)',
  txt:  'var(--ink)',
  mut:  'var(--ink-2)',
  dim:  'var(--ink-3)',
  card: 'var(--paper-raised)',
  card2: 'var(--paper)',
};
let ANIM = true;
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const shouldAnim = () => ANIM && !reduceMotion();
let CLIP_UID = 0;

/* ─── Tooltip ─── */
let tipEl = null;
function tipShow(html, e) {
  if (!tipEl) tipEl = $('#tip');
  tipEl.innerHTML = html; tipEl.style.display = 'block';
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  let x = e.clientX + 14, y = e.clientY + 14;
  if (x + w > innerWidth - 8) x = e.clientX - w - 14;
  if (y + h > innerHeight - 8) y = e.clientY - h - 14;
  tipEl.style.left = Math.max(8, x) + 'px';
  tipEl.style.top = Math.max(48, y) + 'px';
}
const tipHide = () => { if (tipEl) tipEl.style.display = 'none'; };
const tipRows = (title, rows) => `<div class="tt-h">${esc(title)}</div>` + rows.filter(Boolean).map(r =>
  `<div class="tt-r"><span>${r.c ? `<i class="dot" style="background:${r.c}"></i>` : ''}${esc(r.l)}</span><b class="${r.cls || ''}">${r.v}</b></div>`).join('');

/* ─── Piezas HTML ─── */
function legend(items) {
  return `<div class="legend">${items.map(i => `<span class="li"><i class="sw ${i.t}" style="--c:${i.c}"></i>${esc(i.l)}</span>`).join('')}</div>`;
}
function segHtml(grp, cur, opts) {
  return `<div class="seg-group" role="group" aria-label="${esc(grp)}">${opts.map(o =>
    `<button type="button" class="seg-btn${cur === o[0] ? ' active' : ''}" data-act="seg" data-grp="${grp}" data-val="${o[0]}" aria-pressed="${cur === o[0]}">${esc(o[1])}</button>`).join('')}</div>`;
}
function sparkline(a, n, kind, tgt) {
  const v = a.slice(0, n), W = 100, H = 28;
  if (!v.length) return '';
  const all = v.concat(tgt ? tgt.filter(x => x) : []);
  let lo = Math.min(...all), hi = Math.max(...all);
  if (kind === 'bar') lo = Math.min(0, lo); else { const p = (hi - lo) * .2 || 1; lo -= p; hi += p; }
  const y = x => H - 2 - ((x - lo) / ((hi - lo) || 1)) * (H - 4);
  const anim = shouldAnim(), animCls = anim ? ' is-anim' : '';
  const cid = anim ? 'sp-clip-' + (++CLIP_UID) : '';
  const defs = anim ? `<defs><clipPath id="${cid}"><rect class="spark-clip-rect" x="-2" y="-4" width="${W + 4}" height="${H + 8}"/></clipPath></defs>` : '';
  const clipAttr = anim ? ` clip-path="url(#${cid})"` : '';
  if (kind === 'bar') {
    const bw = W / 12, y0 = y(0);
    const bars = v.map((x, i) => {
      const yy = y(x);
      return `<rect class="spark-bar" x="${(i * bw + 1).toFixed(1)}" y="${Math.min(yy, y0).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${Math.max(1, Math.abs(yy - y0)).toFixed(1)}" style="--d:${i * 20}ms;transform-origin:${x >= 0 ? 'bottom' : 'top'};fill:${i === n - 1 ? C.real : 'var(--violet-200)'}"/>`;
    }).join('');
    const tl = tgt && tgt.some(x => x)
      ? `<polyline class="spark-line"${clipAttr} fill="none" vector-effect="non-scaling-stroke" stroke-width="1.5" style="stroke:${C.tgt}" points="${tgt.map((x, i) => x ? `${(i * bw + bw / 2).toFixed(1)},${y(x).toFixed(1)}` : '').filter(Boolean).join(' ')}"/>`
      : '';
    return `<svg class="spark${animCls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${defs}${bars}${tl}</svg>`;
  }
  const bw = W / 12;
  const pts = v.map((x, i) => `${(i * bw + bw / 2).toFixed(1)},${y(x).toFixed(1)}`).join(' ');
  return `<svg class="spark${animCls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${defs}<polyline class="spark-line"${clipAttr} fill="none" vector-effect="non-scaling-stroke" stroke-width="2" style="stroke:${C.real}" points="${pts}"/></svg>`;
}
function trendBadge(dir, cls, title, valTxt) {
  const paths = {
    up: '<path d="M6 1.5L10.5 6.5H7.2V10.5H4.8V6.5H1.5Z"/>',
    down: '<path d="M6 10.5L1.5 5.5H4.8V1.5H7.2V5.5H10.5Z"/>',
    flat: '<path d="M1.5 4.8H6.5V2.2L10.8 6L6.5 9.8V7.2H1.5Z"/>',
  };
  const statusTxt = cls === 'pos' ? 'Mejorando' : cls === 'neg' ? 'Deteriorando' : dir === 'flat' ? 'Estable' : 'Variación';
  const tip = tipRows(title || 'Tendencia vs periodo anterior', [
    { l: 'Tendencia', v: statusTxt, cls },
    valTxt ? { l: 'Variación', v: valTxt, cls } : null,
  ]);
  return `<span class="trend-ind ${cls}" data-tip="${esc(tip)}" aria-label="${esc(statusTxt + (valTxt ? ': ' + valTxt : ''))}"><svg viewBox="0 0 12 12" aria-hidden="true">${paths[dir]}</svg></span>`;
}
function trendRel(cur, ref, o = {}) {
  if (!ref || !isFinite(cur) || !isFinite(ref)) return '';
  const d = (cur - ref) / Math.abs(ref), tol = o.tol != null ? o.tol : 0.015;
  const dir = Math.abs(d) < tol ? 'flat' : d > 0 ? 'up' : 'down';
  const good = o.inv ? d <= 0 : d >= 0;
  const cls = dir === 'flat' || o.neutral ? 'neu' : good ? 'pos' : 'neg';
  const lbl = o.lbl || PY;
  return trendBadge(dir, cls, o.title || `Tendencia vs ${lbl}`, `${d >= 0 ? '+' : ''}${(d * 100).toFixed(1)}% vs ${lbl}`);
}
function trendPP(cur, ref, o = {}) {
  if (!isFinite(cur) || !isFinite(ref) || ref === 0) return '';
  const d = cur - ref, tol = o.tol != null ? o.tol : 0.004;
  const dir = Math.abs(d) < tol ? 'flat' : d > 0 ? 'up' : 'down';
  const good = o.inv ? d <= 0 : d >= 0;
  const cls = dir === 'flat' || o.neutral ? 'neu' : good ? 'pos' : 'neg';
  const v = Math.round(d * 1000) / 10, lbl = o.lbl || PY;
  return trendBadge(dir, cls, o.title || `Tendencia vs ${lbl}`, `${v >= 0 ? '+' : ''}${v.toFixed(1)} pp vs ${lbl}`);
}
function kpiCard(o) {
  const rows = (o.rows || []).map(r => `<div class="k-row"><span class="lbl">${esc(r.lbl)}</span><span class="val ${r.cls || 'neu'}">${r.val}</span></div>`).join('');
  let bar = '';
  if (o.bar && o.bar.p != null) {
    const p = o.bar.p, cls = p >= TH.ok ? 'ok' : p >= TH.warn ? 'warn' : 'bad', w = Math.min(p, 1.3) / 1.3 * 100;
    bar = `<div class="k-bar" role="img" aria-label="${esc(o.lbl)}: ${pct0(p)} del presupuesto"><div class="k-track"><div class="k-fill ${cls}" data-w="${w.toFixed(1)}"></div><div class="k-tick" style="left:${(100 / 1.3).toFixed(1)}%"></div></div><div class="k-bl"><span>${o.bar.l}</span><span>${o.bar.r}</span></div></div>`;
  }
  return `<article class="kpi"><div class="k-lbl">${o.icon || ''}${esc(o.lbl)}</div><div class="k-val num"><span class="k-val-main">${o.val}</span>${o.trend || ''}</div>${o.spark || ''}<div class="k-rows">${rows}</div>${o.split || ''}${bar}</article>`;
}
function fillBars(root) {
  const set = () => {
    $$('.k-fill[data-w]', root).forEach(b => { b.style.width = b.dataset.w + '%'; });
    $$('.k-split-seg[data-w]', root).forEach(b => { b.style.width = b.dataset.w + '%'; });
    $$('.cap-b-fill[data-w]', root).forEach(b => { b.style.width = b.dataset.w + '%'; });
  };
  if (!shouldAnim()) {
    set();
    $$('.spark-line[clip-path]', root).forEach(p => p.removeAttribute('clip-path'));
    return;
  }
  requestAnimationFrame(() => requestAnimationFrame(set));
  $$('.spark', root).forEach((svg, idx) => {
    const rect = svg.querySelector('.spark-clip-rect');
    const line = svg.querySelector('.spark-line');
    if (!rect || !line) return;
    d3.select(rect).attr('width', 0)
      .transition().delay(60 + idx * 35).duration(480).ease(d3.easeCubicOut)
      .attr('width', 104)
      .on('end interrupt cancel', () => { line.removeAttribute('clip-path'); });
  });
}
const ICON = {
  eur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 9a5 5 0 1 0 0 6M5 11h7M5 14h7"/></svg>',
  gp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/></svg>',
  eb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 9.5h4.5a1.5 1.5 0 010 3H9"/></svg>',
  u: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 9 9h-9z"/></svg>',
  pp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
  pc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  clk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};

/* ─── Tabla de datos desplegable + CSV bajo figuras (estilo Folio) ─── */
function attachFigureTable(host, opts) {
  if (!host) return;
  const uid = 'ftbl-' + Math.random().toString(36).slice(2, 8);
  const cap = document.createElement('div');
  cap.className = 'fig-caption';
  cap.innerHTML = `<div class="fig-meta"><span class="micro-upper">${esc(opts.fig)}</span><span class="fig-text">${esc(opts.caption)}</span></div>
    <div class="fig-actions">
      <button type="button" class="ed-btn" aria-expanded="false" aria-controls="${uid}">Mostrar tabla de datos ↓</button>
      ${opts.csvName ? `<button type="button" class="ed-btn" data-csv="1">Exportar CSV</button>` : ''}
    </div>`;
  const wrap = document.createElement('div');
  wrap.className = 'fig-table-wrap';
  wrap.id = uid;
  wrap.hidden = true;
  const btn = cap.querySelector('button[aria-controls]');
  const build = () => {
    const ths = opts.headers.map((h, i) => `<th${i > 0 ? ' style="text-align:right"' : ''}>${esc(h)}</th>`).join('');
    const trs = opts.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' style="text-align:left"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('');
    wrap.innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    if (!open && !wrap.innerHTML) build();
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'Mostrar tabla de datos ↓' : 'Ocultar tabla de datos ↑';
    wrap.hidden = open;
  });
  const csvBtn = cap.querySelector('[data-csv]');
  if (csvBtn) csvBtn.addEventListener('click', () => exportCSV(opts.csvName, opts.headers, opts.rows));
  host.innerHTML = '';
  host.appendChild(cap);
  host.appendChild(wrap);
}

/* ─── Folio Signature Rotated-Numeral Bars (Cumplimiento de objetivos) ─── */
function renderRotatedKpiBars(el, items) {
  const maxVal = Math.max(125, ...items.map(i => Math.round((i.val || 0) * 100)));
  const cols = ['var(--violet)', 'var(--vermilion)', 'var(--magenta)'];
  const onCols = ['var(--on-violet)', 'var(--on-vermilion)', 'var(--on-magenta)'];
  const anim = shouldAnim();
  const barsHtml = items.map((it, i) => {
    const pctNum = Math.round((it.val || 0) * 100);
    const ratio = clamp(pctNum / maxVal, 0.08, 1);
    const delayStyle = anim ? `transition-delay:${i * 75}ms;` : '';
    const initScale = anim ? 0 : ratio;
    return `<button type="button" class="rot-bar-btn" data-rot-idx="${i}" data-ratio="${ratio.toFixed(3)}" aria-label="${esc(it.label)}: ${pctNum}% del objetivo">
      <div class="rot-bar-fill" style="${delayStyle}background:${cols[i % 3]};transform:scaleY(${initScale.toFixed(3)})"></div>
      <div class="rot-num-anchor"><span class="rot-num-text">${pctNum}%</span></div>
      <div class="rot-bar-clip" style="${delayStyle}--bar-ratio:${initScale.toFixed(3)}">
        <div class="rot-num-anchor"><span class="rot-num-text" style="color:${onCols[i % 3]}">${pctNum}%</span></div>
      </div>
    </button>`;
  }).join('');
  const labelsHtml = items.map(it => `<div class="rot-bar-label"><span>${esc(it.label)}</span><span class="mono">${esc(it.sub)}</span></div>`).join('');
  el.innerHTML = `<div class="rot-bars-stage">${barsHtml}</div><div class="rot-bars-labels">${labelsHtml}</div>`;
  if (anim) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('.rot-bar-btn', el).forEach(btn => {
        const r = btn.dataset.ratio;
        const fill = btn.querySelector('.rot-bar-fill');
        const clip = btn.querySelector('.rot-bar-clip');
        if (fill) fill.style.transform = `scaleY(${r})`;
        if (clip) clip.style.setProperty('--bar-ratio', r);
      });
    }));
  }
  $$('.rot-bar-btn', el).forEach(btn => {
    const it = items[+btn.dataset.rotIdx];
    const show = e => tipShow(tipRows(it.label, [{ l: 'Cumplimiento', v: Math.round(it.val * 100) + '%', cls: attCls(it.val) }, { l: 'Real / Forecast', v: it.realTxt }, { l: 'Objetivo', v: it.tgtTxt }]), e);
    btn.addEventListener('mousemove', show);
    btn.addEventListener('mouseleave', tipHide);
  });
}

/* ─── Toolkit SVG D3 & Animaciones ─── */
function mount(el, H, m) {
  el.textContent = '';
  const W = Math.max(280, Math.round(el.clientWidth) || 520);
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img')
    .style('width', '100%').style('height', 'auto').style('display', 'block').style('overflow', 'visible');
  const defs = svg.append('defs');
  const g = svg.append('g').attr('transform', `translate(${m.l},${m.t})`);
  return { svg, defs, g, W, H, iw: W - m.l - m.r, ih: H - m.t - m.b, m };
}
function animClip(c, sel, o = {}) {
  if (!shouldAnim()) return sel;
  const id = 'folio-clip-' + (++CLIP_UID);
  const x0 = o.xStart != null ? o.xStart : -12;
  const x1 = o.xEnd != null ? o.xEnd : c.iw + 20;
  const w = Math.max(0, x1 - x0);
  const r = c.defs.append('clipPath').attr('id', id)
    .append('rect').attr('x', x0).attr('y', -30).attr('width', 0).attr('height', c.ih + 60);
  sel.attr('clip-path', `url(#${id})`);
  r.transition().delay(o.delay || 0).duration(o.dur || 500).ease(d3.easeCubicOut)
    .attr('width', w)
    .on('end interrupt cancel', () => { sel.attr('clip-path', null); });
  return sel;
}
function animLine(c, pathSel, o = {}) {
  return animClip(c, pathSel, o);
}
function txt(p, x, y, s, o = {}) {
  return p.append('text').attr('x', x).attr('y', y).attr('text-anchor', o.a || 'start')
    .style('font-size', (o.s || 11) + 'px').style('fill', o.f || C.dim)
    .style('font-family', o.sans ? 'var(--font-sans)' : 'var(--font-mono)')
    .style('font-weight', o.w || 500)
    .style('paint-order', 'stroke').style('stroke', 'var(--paper-raised)').style('stroke-width', '3px').style('stroke-linejoin', 'round').text(s);
}
function yGrid(c, y, fmt, n = 4) {
  y.ticks(n).forEach(t => {
    c.g.append('line').attr('x1', 0).attr('x2', c.iw).attr('y1', y(t)).attr('y2', y(t))
      .style('stroke', t === 0 ? C.axis : C.grid).attr('stroke-width', t === 0 ? 1.2 : 0.8)
      .attr('stroke-dasharray', t === 0 ? null : '2 3');
    txt(c.g, -8, y(t) + 4, fmt(t), { a: 'end' });
  });
}
function xMonths(c, x, n) {
  x.domain().forEach(i => txt(c.g, x(i) + x.bandwidth() / 2, c.ih + 17, MONTHS[i], {
    a: 'middle', f: i < n ? C.mut : C.dim, w: i === n - 1 ? 700 : 400, sans: true
  }));
}
const axM = v => (v / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 }) + 'M';
const axK = v => Math.abs(v) >= 1000 ? axM(v) : Math.round(v) + 'k';
const axP = v => Math.round(v * 100) + '%';
function wrapLabel(s, max) {
  const w = s.split(' '), out = []; let cur = '';
  w.forEach(t => { if ((cur + ' ' + t).trim().length > max && cur) { out.push(cur); cur = t; } else cur = (cur + ' ' + t).trim(); });
  if (cur) out.push(cur);
  return out.slice(0, 3);
}

/* Barras mensuales o líneas (ratios) + líneas Ppto y FY26 */
function monthlyChart(el, o) {
  const n = o.closed, isLine = o.kind === 'line', anim = shouldAnim();
  const c = mount(el, o.h || 200, { t: 16, r: 8, b: 26, l: isLine ? 42 : 50 });
  const nz = a => a && a.some(v => v) ? a.map(v => v ? v : null) : null;
  const tgt = nz(o.tgt), py = nz(o.py), real = o.real.slice(0, n);
  const vals = [...real, ...(tgt || []), ...(py || [])].filter(v => v != null && isFinite(v));
  let lo, hi;
  if (isLine) { lo = d3.min(vals); hi = d3.max(vals); const p = (hi - lo) * .25 || Math.abs(hi) * .1 || .01; lo -= p; hi += p; }
  else { lo = Math.min(0, d3.min(vals)); hi = Math.max(0, d3.max(vals)); hi += (hi - lo) * .14; }
  const y = d3.scaleLinear().domain([lo, hi]).nice(4).range([c.ih, 0]);
  const x = d3.scaleBand().domain(d3.range(12)).range([0, c.iw]).padding(.26);
  yGrid(c, y, o.ax); xMonths(c, x, n);
  const cx = i => x(i) + x.bandwidth() / 2, step = x.step();
  const hl = c.g.append('rect').attr('y', 0).attr('height', c.ih).attr('width', step).style('fill', C.card2).style('opacity', 0).style('pointer-events', 'none');
  const path = (a, color, w, dash, delay = 0) => {
    const ln = d3.line().defined(d => d.v != null).x(d => cx(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX);
    const p = c.g.append('path').datum(a.map((v, i) => ({ v, i }))).attr('d', ln).attr('fill', 'none').style('stroke', color).attr('stroke-width', w).attr('stroke-dasharray', dash || null);
    animLine(c, p, { dash, delay, dur: 500 });
  };
  if (!isLine) {
    const bw = Math.min(x.bandwidth(), 30), y0 = y(0);
    real.forEach((v, i) => {
      const yy = y(v), ty = Math.min(yy, y0), th = Math.max(1.5, Math.abs(yy - y0));
      const r = c.g.append('rect').attr('class', 'ch-bar').attr('x', cx(i) - bw / 2).attr('width', bw)
        .style('fill', C.real).style('opacity', i === n - 1 ? 1 : 0.78);
      if (anim) {
        r.attr('y', y0).attr('height', 0)
          .transition().delay(i * 24).duration(380).ease(d3.easeCubicOut)
          .attr('y', ty).attr('height', th);
      } else {
        r.attr('y', ty).attr('height', th);
      }
    });
  }
  if (py) path(py, C.py, 1.6, '4 3', 60);
  if (tgt) {
    path(tgt, C.tgt, 1.9, null, 90);
    tgt.forEach((v, i) => {
      if (v == null) return;
      const dot = c.g.append('circle').attr('class', 'ch-dot').attr('cx', cx(i)).attr('cy', y(v)).style('fill', C.tgt).style('stroke', C.card).attr('stroke-width', 1);
      if (anim) dot.attr('r', 0).transition().delay(120 + i * 24).duration(200).attr('r', 2.6);
      else dot.attr('r', 2.6);
    });
  }
  if (isLine) {
    path(real.map(v => v || null), C.real, 2.4, null, 40);
    real.forEach((v, i) => {
      if (!v) return;
      const tr = i === n - 1 ? 4.2 : 3;
      const dot = c.g.append('circle').attr('class', 'ch-dot').attr('cx', cx(i)).attr('cy', y(v)).style('fill', C.real).style('stroke', C.card).attr('stroke-width', 1.5);
      if (anim) dot.attr('r', 0).transition().delay(80 + i * 28).duration(220).attr('r', tr);
      else dot.attr('r', tr);
    });
  }
  const lv = real[n - 1];
  if (lv != null) {
    const lbl = txt(c.g, cx(n - 1), y(lv) + (lv >= 0 ? -8 : 15), o.fmt(lv), { a: 'middle', f: C.txt, w: 700 });
    if (anim) lbl.style('opacity', 0).transition().delay(Math.min(340, (n - 1) * 24 + 160)).duration(220).style('opacity', 1);
  }
  c.svg.attr('aria-label', `${o.name}: último mes ${MONTHS[n - 1]} ${o.fmt(lv || 0)}`);
  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - (step - x.bandwidth()) / 2).attr('y', 0).attr('width', step).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', e => {
        hl.attr('x', x(i) - (step - x.bandwidth()) / 2).style('opacity', 0.85);
        const rv = i < n ? real[i] : null, t = tgt && tgt[i], p = py && py[i];
        let vs = null; if (rv != null && t) { const d = isLine ? dPP(rv, t, { inv: o.inv }) : dRel(rv, t, { inv: o.inv }); vs = { l: 'vs Ppto', v: d.val, cls: d.cls }; }
        let vp = null; if (rv != null && p) { const d = isLine ? dPP(rv, p, { inv: o.inv }) : dRel(rv, p, { inv: o.inv }); vp = { l: 'vs FY26', v: d.val, cls: d.cls }; }
        tipShow(tipRows(MONTHS[i] + (i < n ? '' : ' (sin cierre)'), [
          rv != null && { c: C.real, l: 'Real', v: o.fmt(rv) },
          t != null && { c: C.tgt, l: 'Ppto', v: o.fmt(t) },
          p != null && { c: C.py, l: 'FY26', v: o.fmt(p) },
          vs, vp
        ]), e);
      }).on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
}

/* Series acumuladas con forecast estacional y banda ±1σ */
function evoSeries(s) {
  const n = s.closed, am = s.am, pm = s.pm, tm = s.tm, ratio = s.ratio;
  const rr = []; for (let i = 0; i < n; i++) if (pm[i] > 0 && am[i] > 0) rr.push(am[i] / pm[i]);
  const sd = Math.max(rr.length > 1 ? stdev(rr) : 0.08, 0.03), sdm = sd / Math.sqrt(Math.max(1, rr.length));
  const o = { real: [], fc: [], py: [], tgt: [], hi: [], lo: [] };
  let a = 0, p = 0, t = 0, sq = 0, sl = 0;
  for (let i = 0; i < 12; i++) {
    p += pm[i]; t += tm[i]; o.py.push(p); o.tgt.push(s.hasTm ? t : null);
    if (i < n) { a += am[i]; o.real.push(a); o.fc.push(i === n - 1 ? a : null); o.hi.push(i === n - 1 ? a : null); o.lo.push(i === n - 1 ? a : null); }
    else {
      a += pm[i] * ratio; sq += pm[i] ** 2; sl += pm[i];
      const band = Math.sqrt(sd * sd * sq + sdm * sdm * sl * sl);
      o.real.push(null); o.fc.push(a); o.hi.push(a + band); o.lo.push(a - band);
    }
  }
  o.sd = sd; return o;
}
function evoChart(el, s, o) {
  const n = s.closed, anim = shouldAnim(), e = evoSeries(s), c = mount(el, 275, { t: 20, r: 78, b: 28, l: 54 });
  const vals = [...e.hi, ...e.real, ...e.py, ...e.tgt, s.tgt, ...e.lo].filter(v => v != null);
  const y = d3.scaleLinear().domain([Math.min(0, d3.min(vals)), d3.max(vals) * 1.06]).nice(4).range([c.ih, 0]);
  const x = d3.scalePoint().domain(d3.range(12)).range([10, c.iw - 6]);
  yGrid(c, y, axM);
  d3.range(12).forEach(i => txt(c.g, x(i), c.ih + 17, MONTHS[i], { a: 'middle', f: i < n ? C.mut : C.dim, w: i === n - 1 ? 700 : 400, sans: true }));
  const shade = c.g.append('rect').attr('x', 0).attr('y', 0).attr('width', x(n - 1)).attr('height', c.ih).style('fill', C.real);
  if (anim) shade.style('opacity', 0).transition().duration(320).style('opacity', .06);
  else shade.style('opacity', .06);
  c.g.append('line').attr('x1', x(n - 1)).attr('x2', x(n - 1)).attr('y1', 0).attr('y2', c.ih).style('stroke', C.axis).attr('stroke-dasharray', '3 3');
  txt(c.g, x(n - 1) - 6, 10, 'REAL', { a: 'end', s: 10 }); txt(c.g, x(n - 1) + 6, 10, 'FORECAST', { s: 10 });
  const ln = (arr, col, w, dash, animOpts) => {
    const p = c.g.append('path').datum(arr.map((v, i) => ({ v, i }))).attr('d', d3.line().defined(d => d.v != null).x(d => x(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
      .attr('fill', 'none').style('stroke', col).attr('stroke-width', w).attr('stroke-dasharray', dash || null);
    animLine(c, p, { dash, ...(animOpts || {}) });
    return p;
  };
  if (n < 12) {
    const band = c.g.append('path').datum(e.hi).attr('d', d3.area().defined((d, i) => e.hi[i] != null).x((d, i) => x(i)).y0((d, i) => y(e.lo[i])).y1((d, i) => y(e.hi[i])).curve(d3.curveMonotoneX))
      .style('fill', C.real).style('opacity', .14);
    animClip(c, band, { xStart: x(n - 1), xEnd: c.iw + 12, delay: 260, dur: 460 });
  }
  ln(e.py, C.py, 1.6, '4 3', { delay: 40, dur: 520 });
  if (s.hasTm) ln(e.tgt, C.tgt, 2, null, { delay: 70, dur: 520 });
  else if (s.tgt) {
    const tl = c.g.append('line').attr('x1', 0).attr('x2', c.iw).attr('y1', y(s.tgt)).attr('y2', y(s.tgt)).style('stroke', C.tgt).attr('stroke-width', 1.6).attr('stroke-dasharray', '6 4');
    animClip(c, tl, { delay: 70, dur: 480 });
  }
  if (n < 12) ln(e.fc, C.real, 2.2, '6 4', { xStart: x(n - 1), xEnd: c.iw + 12, delay: 260, dur: 460 });
  ln(e.real, C.real, 2.8, null, { delay: 20, dur: 480 });
  e.real.forEach((v, i) => {
    if (v == null) return;
    const tr = i === n - 1 ? 5 : 3.2;
    const dot = c.g.append('circle').attr('class', 'ch-dot').attr('cx', x(i)).attr('cy', y(v)).style('fill', C.real).style('stroke', C.card).attr('stroke-width', 1.5);
    if (anim) dot.attr('r', 0).transition().delay(60 + i * 28).duration(220).attr('r', tr);
    else dot.attr('r', tr);
  });
  const ends = [{ v: e.fc[11] != null ? e.fc[11] : e.real[11], l: o.fcLabel || 'FC', c: C.real }, { v: s.hasTm ? e.tgt[11] : s.tgt, l: 'Ppto', c: C.tgt }, { v: e.py[11], l: 'FY26', c: C.py }].filter(d => d.v != null).sort((a, b) => b.v - a.v);
  let last = -99;
  ends.forEach((d, idx) => {
    let yy = y(d.v); if (yy - last < 14) yy = last + 14; last = yy;
    const lbl = txt(c.g, c.iw + 4, yy + 4, `${d.l} ${(d.v / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 })}M`, { f: d.c === C.py ? C.dim : C.txt, s: 10.5, w: 600 });
    if (anim) lbl.style('opacity', 0).transition().delay((n < 12 ? 460 : 340) + idx * 45).duration(240).style('opacity', 1);
  });
  c.svg.attr('aria-label', `Evolución acumulada de ${o.name}.`);
  const hl = c.g.append('line').attr('y1', 0).attr('y2', c.ih).style('stroke', C.axis).style('opacity', 0).style('pointer-events', 'none');
  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - c.iw / 24).attr('y', 0).attr('width', c.iw / 12).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', ev => {
        hl.attr('x1', x(i)).attr('x2', x(i)).style('opacity', .65);
        const act = e.real[i], fc = e.fc[i], t = e.tgt[i], p = e.py[i];
        tipShow(tipRows(MONTHS[i] + ' · acumulado', [
          act != null && { c: C.real, l: 'Real', v: fM(act) + ' M€' },
          act == null && fc != null && { c: C.real, l: 'Forecast', v: fM(fc) + ' M€' },
          act == null && e.lo[i] != null && { l: 'Rango ±1σ', v: `${fM(e.lo[i])} a ${fM(e.hi[i])}` },
          t != null && { c: C.tgt, l: 'Ppto', v: fM(t) + ' M€' },
          p != null && { c: C.py, l: 'FY26', v: fM(p) + ' M€' },
          act != null && t ? { l: 'vs Ppto', v: dRel(act, t).val, cls: dRel(act, t).cls } : null
        ]), ev);
      }).on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
  return e;
}

/* Cascada (puente) */
function waterfall(el, steps, o) {
  const anim = shouldAnim();
  const c = mount(el, o.h || 260, { t: 28, r: 10, b: 54, l: 56 });
  let run = 0; const pts = [];
  steps.forEach(s => { if (s.type === 'anchor') { s.b = null; s.t = s.val; run = s.val; } else { s.b = run; s.t = run + s.val; run = s.t; } pts.push(s.t); if (s.b != null) pts.push(s.b); });
  const lo = d3.min(pts), hi = d3.max(pts), span = (hi - lo) || Math.abs(hi) * .05 || 1;
  let dmin = lo >= 0 ? Math.max(0, lo - span * .9) : lo - span * .15;
  if (lo >= 0 && dmin < lo * 0.3) dmin = 0;
  const trunc = dmin > 0, base = dmin > 0 ? dmin : Math.min(0, lo);
  const y = d3.scaleLinear().domain([dmin, hi + span * .22]).range([c.ih, 0]);
  const x = d3.scaleBand().domain(d3.range(steps.length)).range([0, c.iw]).padding(.28);
  yGrid(c, y, o.ax || axM);
  if (trunc) txt(c.g, 0, -14, 'Eje recortado: no empieza en 0', { s: 10, sans: true, f: C.dim });
  steps.forEach((s, i) => {
    const xx = x(i), bw = x.bandwidth();
    const top = s.type === 'anchor' ? y(s.val) : Math.min(y(s.b), y(s.t));
    const h = s.type === 'anchor' ? y(base) - y(s.val) : Math.max(3, Math.abs(y(s.b) - y(s.t)));
    const col = s.type === 'anchor' ? (s.color || C.tgt) : (s.val >= 0 ? C.pos : C.neg);
    if (i > 0) {
      const conn = c.g.append('line').attr('x1', x(i - 1) + bw).attr('x2', xx).attr('y1', y(steps[i - 1].t)).attr('y2', y(steps[i - 1].t)).style('stroke', C.dim).attr('stroke-dasharray', '2 3');
      if (anim) conn.style('opacity', 0).transition().delay(i * 60).duration(180).style('opacity', 1);
    }
    const bar = c.g.append('rect').attr('class', 'ch-bar').attr('x', xx).attr('width', bw).style('fill', col).style('opacity', s.type === 'anchor' ? 1 : .9)
      .on('mousemove', e => tipShow(s.tip || tipRows(s.label, [{ l: s.type === 'anchor' ? 'Valor' : 'Efecto', v: (s.type === 'anchor' ? o.fA(s.val) : o.fD(s.val)) }]), e)).on('mouseleave', tipHide);
    const th = Math.max(1, h);
    if (anim) {
      const startY = s.type === 'anchor' ? y(base) : y(s.b);
      bar.attr('y', startY).attr('height', 0)
        .transition().delay(i * 60).duration(380).ease(d3.easeCubicOut)
        .attr('y', top).attr('height', th);
    } else {
      bar.attr('y', top).attr('height', th);
    }
    const lab = s.type === 'anchor' ? o.fA(s.val) : o.fD(s.val);
    const below = s.type === 'delta' && s.val < 0;
    const lbl = txt(c.g, xx + bw / 2, below ? top + h + 14 : top - 6, lab, { a: 'middle', f: C.txt, w: 700 });
    if (anim) lbl.style('opacity', 0).transition().delay(i * 60 + 160).duration(220).style('opacity', 1);
    wrapLabel(s.label, Math.max(8, Math.floor(bw / 6.3))).forEach((ln, k) => txt(c.g, xx + bw / 2, c.ih + 17 + k * 13, ln, { a: 'middle', f: C.mut, sans: true }));
  });
  c.svg.attr('aria-label', o.name || 'Cascada');
}

/* Barras agrupadas */
function groupBars(el, groups, o) {
  const anim = shouldAnim();
  const c = mount(el, o.h || 220, { t: 18, r: 10, b: 30, l: 42 });
  const hi = d3.max(groups, g => d3.max(g.vals, v => v.v)) * 1.18 || 1;
  const y = d3.scaleLinear().domain([0, hi]).nice(4).range([c.ih, 0]);
  const x0 = d3.scaleBand().domain(groups.map(g => g.label)).range([0, c.iw]).padding(.26);
  const x1 = d3.scaleBand().domain(groups[0].vals.map(v => v.k)).range([0, x0.bandwidth()]).padding(.08);
  yGrid(c, y, o.ax || (v => Math.round(v)));
  groups.forEach((g, gi) => {
    g.vals.forEach((v, vi) => {
      const ty = y(v.v), th = Math.max(0, c.ih - ty);
      const bar = c.g.append('rect').attr('class', 'ch-bar').attr('x', x0(g.label) + x1(v.k)).attr('width', Math.min(x1.bandwidth(), 34)).style('fill', v.c).style('opacity', v.o || 1)
        .on('mousemove', e => tipShow(tipRows(`${g.label} · ${v.k}`, [{ c: v.c, l: o.unit || 'Valor', v: o.fmt(v.v) }]), e)).on('mouseleave', tipHide);
      if (anim) {
        bar.attr('y', c.ih).attr('height', 0)
          .transition().delay(gi * 60 + vi * 35).duration(400).ease(d3.easeCubicOut)
          .attr('y', ty).attr('height', th);
      } else {
        bar.attr('y', ty).attr('height', th);
      }
      const lbl = txt(c.g, x0(g.label) + x1(v.k) + Math.min(x1.bandwidth(), 34) / 2, ty - 5, o.fmt(v.v), { a: 'middle', f: C.txt, s: 10.5, w: 600 });
      if (anim) lbl.style('opacity', 0).transition().delay(gi * 60 + vi * 35 + 180).duration(200).style('opacity', 1);
    });
    txt(c.g, x0(g.label) + x0.bandwidth() / 2, c.ih + 18, g.label, { a: 'middle', f: C.mut, sans: true });
  });
  c.svg.attr('aria-label', o.name || 'Barras agrupadas');
}

/* Líneas mensuales de varias series */
function lineChart(el, series, o) {
  const n = o.closed, anim = shouldAnim(), c = mount(el, o.h || 210, { t: 16, r: 10, b: 26, l: o.l || 44 });
  const vals = series.flatMap(s => s.v.filter(v => v != null && isFinite(v)));
  let lo = d3.min(vals), hi = d3.max(vals); const p = (hi - lo) * .22 || Math.abs(hi) * .1 || 1; lo -= p; hi += p;
  const y = d3.scaleLinear().domain([lo, hi]).nice(4).range([c.ih, 0]);
  const x = d3.scalePoint().domain(d3.range(12)).range([8, c.iw - 8]);
  yGrid(c, y, o.ax);
  d3.range(12).forEach(i => txt(c.g, x(i), c.ih + 17, MONTHS[i], { a: 'middle', f: i < n ? C.mut : C.dim, w: i === n - 1 ? 700 : 400, sans: true }));
  series.forEach((s, si) => {
    const path = c.g.append('path').datum(s.v.map((v, i) => ({ v, i }))).attr('d', d3.line().defined(d => d.v != null).x(d => x(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
      .attr('fill', 'none').style('stroke', s.c).attr('stroke-width', s.w || 2.2).attr('stroke-dasharray', s.dash || null);
    animLine(c, path, { dash: s.dash, delay: si * 80, dur: 520 });
    if (s.dots) s.v.forEach((v, i) => {
      if (v == null) return;
      const dot = c.g.append('circle').attr('class', 'ch-dot').attr('cx', x(i)).attr('cy', y(v)).style('fill', s.c).style('stroke', C.card).attr('stroke-width', 1.4);
      if (anim) dot.attr('r', 0).transition().delay(si * 80 + 60 + i * 26).duration(200).attr('r', 3);
      else dot.attr('r', 3);
    });
  });
  const hl = c.g.append('line').attr('y1', 0).attr('y2', c.ih).style('stroke', C.axis).style('opacity', 0).style('pointer-events', 'none');
  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - c.iw / 24).attr('y', 0).attr('width', c.iw / 12).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', ev => { hl.attr('x1', x(i)).attr('x2', x(i)).style('opacity', .6); tipShow(tipRows(MONTHS[i], series.map(s => s.v[i] != null && { c: s.c, l: s.name, v: o.fmt(s.v[i]) })), ev); })
      .on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
  c.svg.attr('aria-label', o.name || 'Evolución mensual');
}

/* Barras apiladas por mes */
function stackedMonthly(el, layers, o) {
  const n = o.closed, anim = shouldAnim(), c = mount(el, o.h || 200, { t: 16, r: 8, b: 26, l: 50 });
  const ref = o.refLine && o.refLine.some(v => v) ? o.refLine : null;
  const tot = d3.range(12).map(i => layers.reduce((s, l) => s + (i < n ? Math.max(0, l.v[i] || 0) : 0), 0));
  const maxV = Math.max(d3.max(tot) || 0, ref ? d3.max(ref.filter(Boolean)) || 0 : 0);
  const y = d3.scaleLinear().domain([0, maxV * 1.14 || 1]).nice(4).range([c.ih, 0]);
  const x = d3.scaleBand().domain(d3.range(12)).range([0, c.iw]).padding(.26);
  yGrid(c, y, o.ax || axK); xMonths(c, x, n);
  const bw = Math.min(x.bandwidth(), 30), unit = o.unit != null ? o.unit : ' k€';
  for (let i = 0; i < n; i++) {
    let acc = 0;
    layers.forEach((l, li) => {
      const v = Math.max(0, l.v[i] || 0); if (!v) return;
      const y1 = y(acc + v), y0 = y(acc), th = Math.max(1, y0 - y1 - 1.5);
      const bar = c.g.append('rect').attr('class', 'ch-bar').attr('x', x(i) + (x.bandwidth() - bw) / 2).attr('width', bw).style('fill', l.c).style('opacity', .92)
        .on('mousemove', e => tipShow(tipRows(MONTHS[i], layers.map(q => ({ c: q.c, l: q.name, v: f0(Math.max(0, q.v[i] || 0)) + unit })).concat(ref && ref[i] ? [{ c: C.py, l: o.refName || PY, v: f0(ref[i]) + unit }] : [])), e)).on('mouseleave', tipHide);
      if (anim) {
        bar.attr('y', y0).attr('height', 0)
          .transition().delay(i * 22 + li * 55).duration(360).ease(d3.easeCubicOut)
          .attr('y', y1).attr('height', th);
      } else {
        bar.attr('y', y1).attr('height', th);
      }
      acc += v;
    });
  }
  if (ref) {
    const cx = i => x(i) + x.bandwidth() / 2;
    const p = c.g.append('path').datum(ref.map((v, i) => ({ v: v || null, i })))
      .attr('d', d3.line().defined(d => d.v != null).x(d => cx(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
      .attr('fill', 'none').style('stroke', C.py).attr('stroke-width', 1.7).attr('stroke-dasharray', '4 3');
    animLine(c, p, { dash: '4 3', delay: 80, dur: 500 });
  }
  c.svg.attr('aria-label', o.name || 'Barras apiladas');
}

/* Balance mensual de horas: Facturadas + Sin facturar vs FY26 */
function capacityBalanceChart(el, o) {
  const n = o.closed, anim = shouldAnim(), c = mount(el, o.h || 245, { t: 18, r: 10, b: 28, l: 48 });
  const avail = o.avail, chg = o.chg, py = o.pyAvail;
  const maxV = Math.max(d3.max(avail.slice(0, n)) || 0, d3.max(chg.slice(0, n)) || 0, py ? d3.max(py.filter(Boolean)) || 0 : 0);
  const y = d3.scaleLinear().domain([0, maxV * 1.15 || 1]).nice(4).range([c.ih, 0]);
  const x = d3.scaleBand().domain(d3.range(12)).range([0, c.iw]).padding(.24);
  const axH = v => (v / 1000).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + 'k';
  yGrid(c, y, axH); xMonths(c, x, n);
  const bw = Math.min(x.bandwidth(), 32), cx = i => x(i) + x.bandwidth() / 2;
  const hl = c.g.append('rect').attr('y', 0).attr('height', c.ih).attr('width', x.step()).style('fill', C.card2).style('opacity', 0).style('pointer-events', 'none');

  for (let i = 0; i < n; i++) {
    const av = Math.max(0, avail[i] || 0), ch = Math.max(0, Math.min(av, chg[i] || 0)), idle = Math.max(0, av - ch);
    const xx = cx(i) - bw / 2;
    const yChg = y(ch), y0 = y(0), hChg = Math.max(1, y0 - yChg);
    const r1 = c.g.append('rect').attr('class', 'ch-bar').attr('x', xx).attr('width', bw).style('fill', C.real).style('opacity', i === n - 1 ? 1 : 0.84);
    if (anim) r1.attr('y', y0).attr('height', 0).transition().delay(i * 26).duration(380).ease(d3.easeCubicOut).attr('y', yChg).attr('height', hChg);
    else r1.attr('y', yChg).attr('height', hChg);

    if (idle > 0) {
      const yAv = y(av), hIdle = Math.max(1.5, yChg - yAv - 1);
      const r2 = c.g.append('rect').attr('class', 'ch-bar').attr('x', xx).attr('width', bw).style('fill', C.tgt).style('opacity', 0.42);
      if (anim) r2.attr('y', yChg).attr('height', 0).transition().delay(i * 26 + 70).duration(340).ease(d3.easeCubicOut).attr('y', yAv).attr('height', hIdle);
      else r2.attr('y', yAv).attr('height', hIdle);
    }
    const uVal = o.util ? o.util[i] : (av ? ch / av : 0);
    if (i === n - 1 || i === 0) {
      const lbl = txt(c.g, cx(i), y(av) - 6, pct0(uVal), { a: 'middle', f: C.txt, s: 10.5, w: 700 });
      if (anim) lbl.style('opacity', 0).transition().delay(i * 26 + 180).duration(220).style('opacity', 1);
    }
  }
  if (py && py.some(Boolean)) {
    const p = c.g.append('path').datum(py.map((v, i) => ({ v: v || null, i })))
      .attr('d', d3.line().defined(d => d.v != null).x(d => cx(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
      .attr('fill', 'none').style('stroke', C.py).attr('stroke-width', 1.7).attr('stroke-dasharray', '4 3');
    animLine(c, p, { dash: '4 3', delay: 80, dur: 500 });
  }
  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - (x.step() - x.bandwidth()) / 2).attr('y', 0).attr('width', x.step()).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', ev => {
        hl.attr('x', x(i) - (x.step() - x.bandwidth()) / 2).style('opacity', 0.85);
        const av = i < n ? (avail[i] || 0) : null, ch = i < n ? (chg[i] || 0) : null, idl = av != null ? Math.max(0, av - ch) : null;
        const u = i < n && o.util ? o.util[i] : null, up = o.pyUtil ? o.pyUtil[i] : null, pyAv = py ? py[i] : null;
        const idlVal = idl != null && o.rate ? idl * o.rate / 1000 : null;
        tipShow(tipRows(MONTHS[i] + (i < n ? '' : ' (sin cierre)'), [
          av != null && { c: C.txt, l: 'Horas disponibles', v: f0(av) + ' h' },
          ch != null && { c: C.real, l: 'Facturadas', v: f0(ch) + ' h' },
          idl != null && { c: C.tgt, l: 'Sin facturar', v: f0(idl) + ' h' },
          u != null && { l: 'Utilización', v: pct(u) + (up ? ` (${dPP(u, up).val})` : ''), cls: u > .93 ? 'amb' : 'pos' },
          idlVal != null && { l: 'Valor teórico ocioso', v: f0(idlVal) + ' k€', cls: 'amb' },
          pyAv != null && { c: C.py, l: `${PY} disponibles`, v: f0(pyAv) + ' h' },
        ]), ev);
      }).on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
  c.svg.attr('aria-label', o.name || 'Balance mensual de horas');
}

/* Matriz Utilización (%) vs Tarifa (€/h) con trayectoria FY26 -> FY27 */
function utilRateMatrixChart(el, items, o) {
  const anim = shouldAnim(), c = mount(el, o.h || 265, { t: 22, r: 22, b: 36, l: 50 });
  const xs = items.flatMap(d => [d.util, d.pyUtil]).concat(o.buUtil ? [o.buUtil] : []).filter(v => v > 0 && isFinite(v));
  const ys = items.flatMap(d => [d.rate, d.pyRate]).concat(o.buRate ? [o.buRate] : []).filter(v => v > 0 && isFinite(v));
  const xMin = Math.min(0.72, (d3.min(xs) || 0.75) - 0.04), xMax = Math.max(1.03, (d3.max(xs) || 1.0) + 0.03);
  const yMin = Math.max(0, (d3.min(ys) || 35) - 6), yMax = (d3.max(ys) || 75) + 6;
  const x = d3.scaleLinear().domain([xMin, xMax]).range([0, c.iw]);
  const y = d3.scaleLinear().domain([yMin, yMax]).nice(4).range([c.ih, 0]);
  const rScale = d3.scaleSqrt().domain([0, d3.max(items, d => d.head) || 50]).range([5, 16]);

  yGrid(c, y, v => Math.round(v) + ' €');
  x.ticks(5).forEach(t => {
    c.g.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', C.grid).attr('stroke-width', 0.8).attr('stroke-dasharray', '2 3');
    txt(c.g, x(t), c.ih + 17, Math.round(t * 100) + '%', { a: 'middle' });
  });
  txt(c.g, c.iw / 2, c.ih + 32, 'Utilización YTD (%)', { a: 'middle', f: C.mut, s: 10.5, sans: true });

  if (x(0.92) < c.iw) {
    c.g.append('rect').attr('x', Math.max(0, x(0.92))).attr('y', 0).attr('width', Math.max(0, c.iw - Math.max(0, x(0.92)))).attr('height', c.ih)
      .style('fill', 'var(--neg)').style('opacity', 0.07);
    txt(c.g, c.iw - 4, 12, 'ZONA SATURACIÓN ≥92%', { a: 'end', f: 'var(--neg)', s: 9.5, w: 600 });
  }
  if (o.buUtil && o.buUtil >= xMin && o.buUtil <= xMax) {
    c.g.append('line').attr('x1', x(o.buUtil)).attr('x2', x(o.buUtil)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', C.axis).attr('stroke-dasharray', '4 3').attr('stroke-width', 1.1);
    txt(c.g, x(o.buUtil) + 4, c.ih - 6, `Media BU ${pct(o.buUtil)}`, { f: C.dim, s: 9.5 });
  }
  if (o.buRate && o.buRate >= yMin && o.buRate <= yMax) {
    c.g.append('line').attr('x1', 0).attr('x2', c.iw).attr('y1', y(o.buRate)).attr('y2', y(o.buRate))
      .style('stroke', C.axis).attr('stroke-dasharray', '4 3').attr('stroke-width', 1.1);
    txt(c.g, 4, y(o.buRate) - 5, `Tarifa BU ${f1(o.buRate)} €/h`, { f: C.dim, s: 9.5 });
  }

  const cols = [C.real, C.tgt, C.purple];
  items.forEach((d, i) => {
    const col = cols[i % cols.length];
    const x1 = x(d.pyUtil), y1 = y(d.pyRate), x2 = x(d.util), y2 = y(d.rate), r = rScale(d.head);
    if (d.pyUtil > 0 && d.pyRate > 0) {
      const seg = c.g.append('line').attr('x1', x1).attr('y1', y1).attr('x2', anim ? x1 : x2).attr('y2', anim ? y1 : y2)
        .style('stroke', col).attr('stroke-width', 1.6).attr('stroke-dasharray', '3 3').style('opacity', 0.8);
      if (anim) seg.transition().delay(100 + i * 80).duration(420).ease(d3.easeCubicOut).attr('x2', x2).attr('y2', y2);
      const ghost = c.g.append('circle').attr('cx', x1).attr('cy', y1).attr('r', Math.max(4, r * 0.6))
        .style('fill', C.card).style('stroke', col).attr('stroke-width', 1.5).attr('stroke-dasharray', '2 2').style('opacity', anim ? 0 : 0.85);
      if (anim) ghost.transition().delay(i * 60).duration(220).style('opacity', 0.85);
    }
    const bub = c.g.append('circle').attr('class', 'ch-dot').attr('cx', x2).attr('cy', y2)
      .style('fill', col).style('fill-opacity', 0.88).style('stroke', C.card).attr('stroke-width', 2)
      .on('mousemove', ev => {
        const du = dPP(d.util, d.pyUtil), dr = dRel(d.rate, d.pyRate);
        tipShow(tipRows(d.name, [
          { c: col, l: `Utilización ${FY}`, v: pct(d.util) + ` (${du.val})`, cls: d.maxUtil && d.util > d.maxUtil ? 'neg' : du.cls },
          d.maxUtil && { l: 'Umbral carga', v: pct0(d.maxUtil) },
          { l: `Tarifa ${FY}`, v: f1(d.rate) + ` €/h (${dr.val})`, cls: dr.cls },
          { l: `Tarifa ${PY}`, v: f1(d.pyRate) + ' €/h' },
          { l: 'Plantilla', v: f0(d.head) + ' FTE' },
          { l: 'Subcontratación', v: pct(d.sub) },
        ]), ev);
      }).on('mouseleave', tipHide);
    if (anim) bub.attr('r', 0).transition().delay(240 + i * 80).duration(320).ease(d3.easeCubicOut).attr('r', r);
    else bub.attr('r', r);

    const lx = x2 > c.iw - 70 ? x2 - r - 5 : x2 + r + 5;
    const anchor = x2 > c.iw - 70 ? 'end' : 'start';
    const lbl = txt(c.g, lx, y2 + 4, d.short, { a: anchor, f: C.txt, s: 11, w: 700, sans: true });
    if (anim) lbl.style('opacity', 0).transition().delay(320 + i * 80).duration(220).style('opacity', 1);
  });
  c.svg.attr('aria-label', o.name || 'Matriz utilización vs tarifa por negocio');
}

/* Barras divergentes por línea */
function divergingGroups(el, groups, o) {
  const anim = shouldAnim();
  const c = mount(el, o.h || 230, { t: 18, r: 10, b: 32, l: 52 });
  const all = groups.flatMap(g => g.vals.map(v => v.v).concat([g.net]));
  const lo = Math.min(0, d3.min(all)), hi = Math.max(0, d3.max(all));
  const y = d3.scaleLinear().domain([lo - (hi - lo) * .1, hi + (hi - lo) * .15]).nice(4).range([c.ih, 0]);
  const x0 = d3.scaleBand().domain(groups.map(g => g.label)).range([0, c.iw]).padding(.25);
  const x1 = d3.scaleBand().domain(groups[0].vals.map(v => v.k)).range([0, x0.bandwidth()]).padding(.10);
  yGrid(c, y, axK);
  groups.forEach((g, gi) => {
    g.vals.forEach((v, vi) => {
      const bw = Math.min(x1.bandwidth(), 28), xx = x0(g.label) + x1(v.k) + (x1.bandwidth() - bw) / 2;
      const ty = Math.min(y(v.v), y(0)), th = Math.max(1.5, Math.abs(y(v.v) - y(0)));
      const bar = c.g.append('rect').attr('class', 'ch-bar').attr('x', xx).attr('width', bw).style('fill', v.c).style('opacity', .92)
        .on('mousemove', e => tipShow(tipRows(`${g.label}`, [{ c: v.c, l: v.k, v: sign(v.v) + ' k€' }, { l: 'Δ ingresos total', v: sign(g.net) + ' k€' }]), e)).on('mouseleave', tipHide);
      if (anim) {
        bar.attr('y', y(0)).attr('height', 0)
          .transition().delay(gi * 70 + vi * 35).duration(380).ease(d3.easeCubicOut)
          .attr('y', ty).attr('height', th);
      } else {
        bar.attr('y', ty).attr('height', th);
      }
    });
    const mx = x0(g.label) + x0.bandwidth() / 2;
    const dia = c.g.append('path').attr('d', d3.symbol(d3.symbolDiamond, 60)()).style('fill', C.txt).style('stroke', C.card).attr('stroke-width', 1.5)
      .on('mousemove', e => tipShow(tipRows(g.label, [{ l: 'Δ ingresos total', v: sign(g.net) + ' k€' }]), e)).on('mouseleave', tipHide);
    if (anim) {
      dia.attr('transform', `translate(${mx},${y(g.net)}) scale(0)`)
        .transition().delay(gi * 70 + 220).duration(240).ease(d3.easeCubicOut)
        .attr('transform', `translate(${mx},${y(g.net)}) scale(1)`);
    } else {
      dia.attr('transform', `translate(${mx},${y(g.net)})`);
    }
    txt(c.g, mx, c.ih + 19, g.label, { a: 'middle', f: C.mut, sans: true });
  });
  c.svg.attr('aria-label', o.name || 'Descomposición por línea');
}

/* Ranking horizontal de desviaciones (Tornado / Diverging horizontal) */
function tornadoChart(el, items, o = {}) {
  const anim = shouldAnim();
  const sorted = items.slice().sort((a, b) => Math.abs(b.val) - Math.abs(a.val));
  const H = Math.max(210, sorted.length * 36 + 44);
  const c = mount(el, o.h || H, { t: 14, r: 62, b: 22, l: 118 });
  const vals = sorted.map(d => d.val).concat([0]);
  const lo = Math.min(0, d3.min(vals)), hi = Math.max(0, d3.max(vals)), span = (hi - lo) || 1;
  const x = d3.scaleLinear().domain([lo - span * 0.14, hi + span * 0.14]).nice(4).range([0, c.iw]);
  const y = d3.scaleBand().domain(sorted.map(d => d.label)).range([0, c.ih]).padding(0.32);

  x.ticks(4).forEach(t => {
    c.g.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', t === 0 ? C.axis : C.grid).attr('stroke-width', t === 0 ? 1.3 : 0.8)
      .attr('stroke-dasharray', t === 0 ? null : '2 3');
    txt(c.g, x(t), c.ih + 15, axK(t), { a: 'middle', s: 10 });
  });

  const x0 = x(0);
  sorted.forEach((d, i) => {
    const yy = y(d.label), bh = y.bandwidth(), col = d.val >= 0 ? C.pos : C.neg;
    const tx = d.val >= 0 ? x0 : x(d.val), tw = Math.max(2, Math.abs(x(d.val) - x0));
    txt(c.g, -8, yy + bh / 2 + 4, d.label, { a: 'end', f: C.txt, s: 11.5, w: 550, sans: true });
    const bar = c.g.append('rect').attr('class', 'ch-bar').attr('y', yy).attr('height', bh).style('fill', col).style('opacity', 0.9)
      .on('mousemove', e => tipShow(d.tip || tipRows(d.label, [{ c: col, l: 'Impacto', v: sign(d.val) + ' k€', cls: d.val >= 0 ? 'pos' : 'neg' }]), e))
      .on('mouseleave', tipHide);
    if (anim) {
      bar.attr('x', x0).attr('width', 0).transition().delay(i * 45).duration(380).ease(d3.easeCubicOut).attr('x', tx).attr('width', tw);
    } else {
      bar.attr('x', tx).attr('width', tw);
    }
    const lx = d.val >= 0 ? x(d.val) + 5 : x(d.val) - 5;
    const lbl = txt(c.g, lx, yy + bh / 2 + 4, sign(d.val) + 'k', { a: d.val >= 0 ? 'start' : 'end', f: col, s: 11, w: 600 });
    if (anim) lbl.style('opacity', 0).transition().delay(i * 45 + 160).duration(200).style('opacity', 1);
  });
  c.svg.attr('aria-label', o.name || 'Ranking de desviaciones');
}

/* Evolución mensual + acumulada de la brecha vs presupuesto */
function gapCumulativeChart(el, o) {
  const n = o.closed, anim = shouldAnim();
  const c = mount(el, o.h || 235, { t: 16, r: 14, b: 26, l: 50 });
  const monthly = [], cum = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const d = (o.real[i] || 0) - (o.tgt[i] || 0);
    monthly.push(d);
    acc += d;
    cum.push(acc);
  }
  const vals = [...monthly, ...cum, 0];
  const lo = Math.min(0, d3.min(vals)), hi = Math.max(0, d3.max(vals)), span = (hi - lo) || 1;
  const y = d3.scaleLinear().domain([lo - span * 0.14, hi + span * 0.16]).nice(4).range([c.ih, 0]);
  const x = d3.scaleBand().domain(d3.range(12)).range([0, c.iw]).padding(0.28);
  yGrid(c, y, axK); xMonths(c, x, n);

  const bw = Math.min(x.bandwidth(), 28), cx = i => x(i) + x.bandwidth() / 2, y0 = y(0);
  const hl = c.g.append('rect').attr('y', 0).attr('height', c.ih).attr('width', x.step()).style('fill', C.card2).style('opacity', 0).style('pointer-events', 'none');

  monthly.forEach((v, i) => {
    const ty = v >= 0 ? y(v) : y0, th = Math.max(1.5, Math.abs(y(v) - y0));
    const bar = c.g.append('rect').attr('class', 'ch-bar').attr('x', cx(i) - bw / 2).attr('width', bw)
      .style('fill', v >= 0 ? C.pos : C.neg).style('opacity', 0.42);
    if (anim) bar.attr('y', y0).attr('height', 0).transition().delay(i * 25).duration(360).ease(d3.easeCubicOut).attr('y', ty).attr('height', th);
    else bar.attr('y', ty).attr('height', th);
  });

  const p = c.g.append('path').datum(cum.map((v, i) => ({ v, i })))
    .attr('d', d3.line().x(d => cx(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
    .attr('fill', 'none').style('stroke', C.real).attr('stroke-width', 2.4);
  animLine(c, p, { delay: 60, dur: 500 });

  cum.forEach((v, i) => {
    const dot = c.g.append('circle').attr('class', 'ch-dot').attr('cx', cx(i)).attr('cy', y(v))
      .style('fill', v >= 0 ? C.pos : C.neg).style('stroke', C.card).attr('stroke-width', 1.5);
    const r = i === n - 1 ? 4.5 : 3;
    if (anim) dot.attr('r', 0).transition().delay(90 + i * 28).duration(200).attr('r', r);
    else dot.attr('r', r);
  });

  if (n > 0) {
    const lv = cum[n - 1];
    const lbl = txt(c.g, cx(n - 1), y(lv) + (lv >= 0 ? -9 : 16), sign(lv) + 'k', { a: 'middle', f: lv >= 0 ? C.pos : C.neg, w: 700 });
    if (anim) lbl.style('opacity', 0).transition().delay(320).duration(220).style('opacity', 1);
  }

  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - (x.step() - x.bandwidth()) / 2).attr('y', 0).attr('width', x.step()).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', ev => {
        hl.attr('x', x(i) - (x.step() - x.bandwidth()) / 2).style('opacity', 0.85);
        const mv = i < n ? monthly[i] : null, cv = i < n ? cum[i] : null;
        tipShow(tipRows(MONTHS[i] + (i < n ? '' : ' (sin cierre)'), [
          i < n && { c: C.txt, l: 'Real mes', v: f0(o.real[i] || 0) + ' k€' },
          o.tgt[i] ? { c: C.tgt, l: 'Ppto mes', v: f0(o.tgt[i]) + ' k€' } : null,
          mv != null && { c: mv >= 0 ? C.pos : C.neg, l: 'Δ mes vs ppto', v: sign(mv) + ' k€', cls: mv >= 0 ? 'pos' : 'neg' },
          cv != null && { c: C.real, l: 'Δ acumulada YTD', v: sign(cv) + ' k€', cls: cv >= 0 ? 'pos' : 'neg' },
        ]), ev);
      }).on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
  c.svg.attr('aria-label', o.name || 'Evolución acumulada de la brecha');
}

/* Matriz de portfolio por línea: Crecimiento YoY vs %GM YTD */
function portfolioMatrixChart(el, items, o = {}) {
  const anim = shouldAnim(), c = mount(el, o.h || 260, { t: 22, r: 22, b: 36, l: 48 });
  const xs = items.map(d => d.growth).concat(o.buGrowth != null ? [o.buGrowth] : []).filter(isFinite);
  const ys = items.map(d => d.gm).concat(o.buGm != null ? [o.buGm] : []).filter(isFinite);
  const xMin = Math.min(-0.1, (d3.min(xs) || 0) - 0.08), xMax = Math.max(0.25, (d3.max(xs) || 0.2) + 0.08);
  const yMin = Math.max(0, (d3.min(ys) || 0.15) - 0.06), yMax = Math.min(0.85, (d3.max(ys) || 0.45) + 0.06);
  const x = d3.scaleLinear().domain([xMin, xMax]).nice(4).range([0, c.iw]);
  const y = d3.scaleLinear().domain([yMin, yMax]).nice(4).range([c.ih, 0]);
  const rScale = d3.scaleSqrt().domain([0, d3.max(items, d => Math.max(0, d.rev)) || 1000]).range([6, 20]);

  yGrid(c, y, axP);
  x.ticks(4).forEach(t => {
    c.g.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', t === 0 ? C.axis : C.grid).attr('stroke-width', t === 0 ? 1.1 : 0.8)
      .attr('stroke-dasharray', t === 0 ? null : '2 3');
    txt(c.g, x(t), c.ih + 17, (t >= 0 ? '+' : '') + Math.round(t * 100) + '%', { a: 'middle' });
  });
  txt(c.g, c.iw / 2, c.ih + 32, `Crecimiento ingresos YTD vs ${PY}`, { a: 'middle', f: C.mut, s: 10.5, sans: true });

  if (o.buGrowth != null && isFinite(o.buGrowth)) {
    c.g.append('line').attr('x1', x(o.buGrowth)).attr('x2', x(o.buGrowth)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', C.axis).attr('stroke-dasharray', '4 3').attr('stroke-width', 1.1);
    txt(c.g, x(o.buGrowth) + 4, 11, `Crec. BU ${pctSigned(o.buGrowth)}`, { f: C.dim, s: 9.5 });
  }
  if (o.buGm != null && isFinite(o.buGm)) {
    c.g.append('line').attr('x1', 0).attr('x2', c.iw).attr('y1', y(o.buGm)).attr('y2', y(o.buGm))
      .style('stroke', C.axis).attr('stroke-dasharray', '4 3').attr('stroke-width', 1.1);
    txt(c.g, 4, y(o.buGm) - 5, `%GM BU ${pct(o.buGm)}`, { f: C.dim, s: 9.5 });
  }

  items.forEach((d, i) => {
    const col = d.att == null ? C.real : d.att >= TH.ok ? C.pos : d.att >= TH.warn ? C.amb : C.neg;
    const cx = x(d.growth), cy = y(d.gm), r = rScale(Math.max(0, d.rev));
    const bub = c.g.append('circle').attr('class', 'ch-dot').attr('cx', cx).attr('cy', cy)
      .style('fill', col).style('fill-opacity', 0.82).style('stroke', C.card).attr('stroke-width', 2)
      .on('mousemove', ev => tipShow(tipRows(d.name, [
        { c: col, l: 'Ingresos YTD', v: f0(d.rev) + ` k€ (${(d.mix * 100).toFixed(0)}% mix)` },
        d.att != null && { l: 'Cumpl. ppto', v: pct0(d.att), cls: attCls(d.att) },
        { l: `Crecimiento vs ${PY}`, v: pctSigned(d.growth), cls: d.growth >= 0 ? 'pos' : 'neg' },
        { l: '%GM Ejecución', v: pct(d.gm) + ` (${dPP(d.gm, d.pyGm).val})` },
        { l: 'GP YTD', v: f0(d.gp) + ' k€' },
      ]), ev)).on('mouseleave', tipHide);
    if (anim) bub.attr('r', 0).transition().delay(80 + i * 70).duration(340).ease(d3.easeCubicOut).attr('r', r);
    else bub.attr('r', r);

    const lx = cx > c.iw - 68 ? cx - r - 5 : cx + r + 5;
    const lbl = txt(c.g, lx, cy + 4, d.short, { a: cx > c.iw - 68 ? 'end' : 'start', f: C.txt, s: 11, w: 700, sans: true });
    if (anim) lbl.style('opacity', 0).transition().delay(180 + i * 70).duration(220).style('opacity', 1);
  });
  c.svg.attr('aria-label', o.name || 'Matriz de portfolio por línea');
}

/* Matriz Calidad del crecimiento: Δ% Ingresos vs Δ% GP (diagonal y = x) */
function growthQualityMatrixChart(el, items, o = {}) {
  const anim = shouldAnim(), c = mount(el, o.h || 255, { t: 22, r: 22, b: 36, l: 48 });
  const xs = items.map(d => d.rg).concat([0]), ys = items.map(d => d.gg).concat([0]);
  const lo = Math.min(-0.1, d3.min(xs) - 0.08, d3.min(ys) - 0.08);
  const hi = Math.max(0.25, d3.max(xs) + 0.08, d3.max(ys) + 0.08);
  const x = d3.scaleLinear().domain([lo, hi]).nice(4).range([0, c.iw]);
  const y = d3.scaleLinear().domain([lo, hi]).nice(4).range([c.ih, 0]);
  const rScale = d3.scaleSqrt().domain([0, d3.max(items, d => Math.max(0, d.rev)) || 1000]).range([6, 18]);

  yGrid(c, y, v => (v >= 0 ? '+' : '') + Math.round(v * 100) + '%');
  x.ticks(4).forEach(t => {
    c.g.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', 0).attr('y2', c.ih)
      .style('stroke', t === 0 ? C.axis : C.grid).attr('stroke-width', t === 0 ? 1.1 : 0.8)
      .attr('stroke-dasharray', t === 0 ? null : '2 3');
    txt(c.g, x(t), c.ih + 17, (t >= 0 ? '+' : '') + Math.round(t * 100) + '%', { a: 'middle' });
  });
  txt(c.g, c.iw / 2, c.ih + 32, `Δ Ingresos YTD vs ${PY}`, { a: 'middle', f: C.mut, s: 10.5, sans: true });

  const diag = c.g.append('line').attr('x1', x(lo)).attr('y1', y(lo)).attr('x2', x(hi)).attr('y2', y(hi))
    .style('stroke', C.tgt).attr('stroke-width', 1.6).attr('stroke-dasharray', '5 4');
  animLine(c, diag, { dash: '5 4', dur: 420 });
  txt(c.g, c.iw - 4, 12, 'ARRIBA: EXPANDE MARGEN · ABAJO: COMPRIME', { a: 'end', f: C.dim, s: 9.5, w: 600 });

  items.forEach((d, i) => {
    const col = d.gg >= d.rg ? C.pos : C.neg;
    const cx = x(d.rg), cy = y(d.gg), r = rScale(Math.max(0, d.rev));
    const bub = c.g.append('circle').attr('class', 'ch-dot').attr('cx', cx).attr('cy', cy)
      .style('fill', col).style('fill-opacity', 0.84).style('stroke', C.card).attr('stroke-width', 2)
      .on('mousemove', ev => tipShow(tipRows(d.name, [
        { c: col, l: `Δ Ingresos vs ${PY}`, v: pctSigned(d.rg), cls: d.rg >= 0 ? 'pos' : 'neg' },
        { l: `Δ GP vs ${PY}`, v: pctSigned(d.gg), cls: d.gg >= 0 ? 'pos' : 'neg' },
        { l: 'Δ %GM', v: dPP(d.gm, d.pyGm).val, cls: dPP(d.gm, d.pyGm).cls },
        { l: 'Ingresos YTD', v: f0(d.rev) + ' k€' },
      ]), ev)).on('mouseleave', tipHide);
    if (anim) bub.attr('r', 0).transition().delay(100 + i * 70).duration(320).ease(d3.easeCubicOut).attr('r', r);
    else bub.attr('r', r);

    const lx = cx > c.iw - 68 ? cx - r - 5 : cx + r + 5;
    const lbl = txt(c.g, lx, cy + 4, d.short, { a: cx > c.iw - 68 ? 'end' : 'start', f: C.txt, s: 11, w: 700, sans: true });
    if (anim) lbl.style('opacity', 0).transition().delay(180 + i * 70).duration(200).style('opacity', 1);
  });
  c.svg.attr('aria-label', o.name || 'Matriz de calidad del crecimiento');
}

/* Proyección acumulada de escenarios de cierre (YTD + Escenario vs Run-rate vs Ppto) */
function scenarioChart(el, o) {
  const n = o.closed, anim = shouldAnim();
  const c = mount(el, o.h || 245, { t: 20, r: 80, b: 28, l: 54 });
  const vals = [...o.real, ...o.sim, ...o.rr, ...(o.bud || []), o.tgt, ...(o.py || [])].filter(v => v != null && isFinite(v));
  const y = d3.scaleLinear().domain([Math.min(0, d3.min(vals)), d3.max(vals) * 1.08 || 1]).nice(4).range([c.ih, 0]);
  const x = d3.scalePoint().domain(d3.range(12)).range([10, c.iw - 6]);
  yGrid(c, y, axM);
  d3.range(12).forEach(i => txt(c.g, x(i), c.ih + 17, MONTHS[i], { a: 'middle', f: i < n ? C.mut : C.dim, w: i === n - 1 ? 700 : 400, sans: true }));

  c.g.append('rect').attr('x', 0).attr('y', 0).attr('width', x(n - 1)).attr('height', c.ih).style('fill', C.real).style('opacity', 0.06);
  c.g.append('line').attr('x1', x(n - 1)).attr('x2', x(n - 1)).attr('y1', 0).attr('y2', c.ih).style('stroke', C.axis).attr('stroke-dasharray', '3 3');

  if (o.tgt) {
    c.g.append('line').attr('x1', 0).attr('x2', c.iw).attr('y1', y(o.tgt)).attr('y2', y(o.tgt))
      .style('stroke', C.tgt).attr('stroke-width', 1.6).attr('stroke-dasharray', '6 4');
    txt(c.g, c.iw + 4, y(o.tgt) + 4, `Obj ${fM(o.tgt)}M`, { f: C.tgt, s: 10.5, w: 600 });
  }

  const ln = (arr, col, w, dash) => {
    const p = c.g.append('path').datum(arr.map((v, i) => ({ v, i }))).attr('d', d3.line().defined(d => d.v != null).x(d => x(d.i)).y(d => y(d.v)).curve(d3.curveMonotoneX))
      .attr('fill', 'none').style('stroke', col).attr('stroke-width', w).attr('stroke-dasharray', dash || null);
    if (anim) animLine(c, p, { dash, dur: 420 });
  };
  if (o.py) ln(o.py, C.py, 1.4, '3 3');
  if (o.bud) ln(o.bud, C.amb, 1.8, '2 3');
  ln(o.rr, C.dim, 1.8, '5 4');
  ln(o.sim, C.purple, 2.6, '6 3');
  ln(o.real, C.real, 2.8, null);

  o.real.forEach((v, i) => {
    if (v == null) return;
    c.g.append('circle').attr('cx', x(i)).attr('cy', y(v)).attr('r', i === n - 1 ? 4.5 : 2.8).style('fill', C.real).style('stroke', C.card).attr('stroke-width', 1.4);
  });
  const endSim = o.sim[11];
  if (endSim != null) {
    c.g.append('circle').attr('cx', x(11)).attr('cy', y(endSim)).attr('r', 4.8).style('fill', C.purple).style('stroke', C.card).attr('stroke-width', 1.5);
    const lblY = o.tgt && Math.abs(y(endSim) - y(o.tgt)) < 14 ? (y(endSim) < y(o.tgt) ? y(o.tgt) - 14 : y(o.tgt) + 14) : y(endSim);
    txt(c.g, c.iw + 4, lblY + 4, `Esc ${fM(endSim)}M`, { f: C.purple, s: 10.5, w: 700 });
  }

  const hl = c.g.append('line').attr('y1', 0).attr('y2', c.ih).style('stroke', C.axis).style('opacity', 0).style('pointer-events', 'none');
  d3.range(12).forEach(i => {
    c.g.append('rect').attr('x', x(i) - c.iw / 24).attr('y', 0).attr('width', c.iw / 12).attr('height', c.ih).style('fill', 'transparent')
      .on('mousemove', ev => {
        hl.attr('x1', x(i)).attr('x2', x(i)).style('opacity', 0.65);
        tipShow(tipRows(MONTHS[i] + ' · acumulado', [
          o.real[i] != null && { c: C.real, l: 'Real YTD', v: fM(o.real[i]) + ' M€' },
          o.sim[i] != null && i >= n - 1 && { c: C.purple, l: 'Tu escenario', v: fM(o.sim[i]) + ' M€' },
          o.rr[i] != null && i >= n - 1 && { c: C.dim, l: 'Run-rate', v: fM(o.rr[i]) + ' M€' },
          o.bud && o.bud[i] != null && i >= n - 1 && { c: C.amb, l: 'YTD + Ppto rest.', v: fM(o.bud[i]) + ' M€' },
          o.tgt && { c: C.tgt, l: 'Objetivo FY', v: fM(o.tgt) + ' M€' },
        ]), ev);
      }).on('mouseleave', () => { hl.style('opacity', 0); tipHide(); });
  });
  c.svg.attr('aria-label', o.name || 'Trayectoria de escenario');
}

