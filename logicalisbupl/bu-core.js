'use strict';
/* ═══════════════════════════════════════════════════════════════
   CORE · configuración, parser, modelo de datos, formato, CSV
   Preserva al 100% el motor analítico de bu_dashboard_v3.
   ═══════════════════════════════════════════════════════════════ */
const VERSION = 'v3.0.0 · Folio';
const FY = 'FY27', PY = 'FY26';
const MONTHS = ['Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic','Ene','Feb'];
const TH = { ok: 0.98, warn: 0.93 };

/* Columnas de la pestaña ANALYTICS (índice base 0) */
const COL = {
  am: [1,2,3,4,5,6,7,8,9,10,11,12], at: 13, xlAcum: 24,
  pm: [29,30,31,32,33,34,35,36,37,38,39,40], pt: 41,
  tm: [58,59,60,61,62,63,64,65,66,67,68,69], tt: 70,
};
/* Filas (base 1). Verificadas contra Rtdos_Servicios_BC_2609 */
const ROW = {
  rev: 28, revOwn: 10, revBU: 16, revROS: 22,
  gp: 52, gpOwn: 34, gpBU: 40, gpROS: 46, gpDes: 161, gpCom: 193, pre: 188, opex: 202, ebitda: 204, gmTot: 70,
  heads: 216, contr: 222, availH: 234, chgH: 244, blH: 272, util: 254, sub: 262, wd: 224, nwd: 266,
};
const LINES = [
  { k:'del', n:'Delivery',         s:'Delivery',   rev:24, gp:48, head:210, util:248, sub:258, rate:275, availH:228, blH:268 },
  { k:'rec', n:'Rec Delivery',     s:'Rec Del.',   rev:25, gp:49 },
  { k:'ms',  n:'Managed Services', s:'MS',         rev:26, gp:50, head:213, util:251, sub:259, rate:277, availH:231, blH:269 },
  { k:'res', n:'Resourcing',       s:'Resourcing', rev:27, gp:51, head:214, util:252, sub:260, rate:279, availH:232, blH:270 },
];
const UTIL_MAX = { del: 0.88, ms: 0.92, res: 1.02 };

let GRID = null;
let D = null, CLOSED_MAX = 0;

const num = v => { if (v == null || v === '') return 0; const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const gv = (r, c) => GRID ? num((GRID[r - 1] || [])[c]) : 0;
const arr = (r, cols) => cols.map(c => gv(r, c));
const rowLabel = r => { const v = GRID && (GRID[r - 1] || [])[0]; return v == null ? '' : String(v).trim(); };
const setGrid = g => { GRID = g; };

const sumTo = (a, n) => a.slice(0, n).reduce((s, v) => s + (v || 0), 0);
const sumFrom = (a, n) => a.slice(n).reduce((s, v) => s + (v || 0), 0);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const stdev = a => { if (a.length < 2) return 0; const m = a.reduce((s, v) => s + v, 0) / a.length; return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };

function rawRow(r) {
  return { am: arr(r, COL.am), pm: arr(r, COL.pm), tm: arr(r, COL.tm), at: gv(r, COL.at), pt: gv(r, COL.pt), tt: gv(r, COL.tt), r };
}
function combine(a, b, sign) {
  const f = (x, y) => x.map((v, i) => v + sign * y[i]);
  return { am: f(a.am, b.am), pm: f(a.pm, b.pm), tm: f(a.tm, b.tm), at: a.at + sign * b.at, pt: a.pt + sign * b.pt, tt: a.tt + sign * b.tt, r: null };
}

function mkSeries(a, type, closed, w) {
  const s = Object.assign({}, a, { type, closed });
  const avg = (x, n) => n > 0 ? sumTo(x, n) / n : 0;
  const wavg = (x, ww, n) => { let t = 0, d = 0; for (let i = 0; i < n; i++) { t += (x[i] || 0) * (ww[i] || 0); d += ww[i] || 0; } return d ? t / d : avg(x, n); };
  if (type === 'stock') { s.actYTD = a.am[closed - 1] || 0; s.pyYTD = a.pm[closed - 1] || 0; }
  else if (type === 'ratio') { s.actYTD = w ? wavg(a.am, w.am, closed) : avg(a.am, closed); s.pyYTD = w ? wavg(a.pm, w.pm, closed) : avg(a.pm, closed); }
  else { s.actYTD = sumTo(a.am, closed); s.pyYTD = sumTo(a.pm, closed); }
  s.avgYTD = avg(a.am, closed); s.avgPyYTD = avg(a.pm, closed);
  s.last = a.am[closed - 1] || 0; s.lastPy = a.pm[closed - 1] || 0; s.lastTm = a.tm[closed - 1] || 0;
  s.hasTm = a.tm.some(v => v !== 0);
  s.tgt = a.tt || (s.hasTm ? sumTo(a.tm, 12) : 0);
  s.tmYTD = sumTo(a.tm, closed);
  s.tmRest = sumFrom(a.tm, closed);
  s.att = type === 'flow' && s.tmYTD ? s.actYTD / s.tmYTD : null;
  if (type === 'flow') {
    let ratio = s.pyYTD !== 0 ? s.actYTD / s.pyYTD : 1;
    if (!(ratio > 0)) ratio = 1;
    if (ratio > 3) ratio = 3;
    s.ratio = ratio;
    s.forecast = s.actYTD + (a.pt - s.pyYTD) * ratio;
    s.fcBud = s.hasTm ? s.actYTD + s.tmRest : null;
  } else { s.ratio = 1; s.forecast = s.actYTD; s.fcBud = null; }
  s.pyTot = a.pt;
  return s;
}

function detectClosed() {
  let n = 0; for (const v of arr(ROW.rev, COL.am)) { if (Math.abs(v) > 1e-6) n++; else break; }
  return Math.max(1, n);
}

function resolveGpOrigin(closed, gpYtd) {
  const tol = Math.max(0.015 * Math.abs(gpYtd), 1.0);
  const maxR = LINES[0].gp - 1;
  const check3 = (r1, r2, r3) => {
    if (r1 <= ROW.rev || r3 > maxR || r1 >= r2 || r2 >= r3) return null;
    const s = sumTo(arr(r1, COL.am), closed) + sumTo(arr(r2, COL.am), closed) + sumTo(arr(r3, COL.am), closed);
    return Math.abs(s - gpYtd) <= tol ? { own: r1, bu: r2, ros: r3, ok: true } : null;
  };
  for (const off of [0, -1, 1, -2, 2]) {
    const hit = check3(ROW.gpOwn + off, ROW.gpBU + off, ROW.gpROS + off);
    if (hit) return hit;
  }
  const totRows = [];
  for (let r = ROW.rev + 1; r <= maxR; r++) {
    if (/total/i.test(rowLabel(r))) totRows.push(r);
  }
  if (totRows.length === 3) {
    const hit = check3(totRows[0], totRows[1], totRows[2]);
    if (hit) return hit;
  }
  return { own: ROW.gpOwn, bu: ROW.gpBU, ros: ROW.gpROS, ok: false };
}

function buildData(cut) {
  if (!GRID) return null;
  CLOSED_MAX = detectClosed();
  const closed = Math.max(1, Math.min(cut || CLOSED_MAX, CLOSED_MAX));
  const F = r => mkSeries(rawRow(r), 'flow', closed);
  const hrs = r => arr(r, COL.am), hrsP = r => arr(r, COL.pm);
  const rat = (r, wr) => mkSeries(rawRow(r), 'ratio', closed, wr ? { am: hrs(wr), pm: hrsP(wr) } : null);
  const rev = F(ROW.rev), gp = F(ROW.gp);
  const revOwnRaw = rawRow(ROW.revOwn), revBURaw = rawRow(ROW.revBU), revROSRaw = rawRow(ROW.revROS);
  const revOwn = mkSeries(revOwnRaw, 'flow', closed);
  const revBU = mkSeries(revBURaw, 'flow', closed);
  const revROS = mkSeries(revROSRaw, 'flow', closed);
  const revExt = mkSeries(combine(revBURaw, revROSRaw, 1), 'flow', closed);
  const gpOrigin = resolveGpOrigin(closed, gp.actYTD);
  const gpOwnRaw = rawRow(gpOrigin.own), gpBURaw = rawRow(gpOrigin.bu), gpROSRaw = rawRow(gpOrigin.ros);
  const gpOwn = mkSeries(gpOwnRaw, 'flow', closed);
  const gpBU = mkSeries(gpBURaw, 'flow', closed);
  const gpROS = mkSeries(gpROSRaw, 'flow', closed);
  const gpExt = mkSeries(combine(gpBURaw, gpROSRaw, 1), 'flow', closed);
  const gpDesRaw = rawRow(ROW.gpDes);
  const des = mkSeries(combine(gpDesRaw, rawRow(ROW.gp), -1), 'flow', closed);
  const mkGm = (g, r) => ({
    am: r.am.map((v, i) => v ? g.am[i] / v : 0),
    pm: r.pm.map((v, i) => v ? g.pm[i] / v : 0),
    ytd: r.actYTD ? g.actYTD / r.actYTD : 0,
    pyYtd: r.pyYTD ? g.pyYTD / r.pyYTD : 0,
    tgtYtd: r.tmYTD ? g.tmYTD / r.tmYTD : 0,
  });
  D = {
    closed, closedMax: CLOSED_MAX, monthLabel: MONTHS[closed - 1],
    periodCode: GRID[3] && GRID[3][closed] != null ? String(GRID[3][closed]) : '',
    rev, gp, des, pre: F(ROW.pre), gpCom: F(ROW.gpCom), opex: F(ROW.opex), ebitda: F(ROW.ebitda),
    revOwn, revBU, revROS, revExt,
    gpOwn, gpBU, gpROS, gpExt, gpOrigin,
    gmOwn: mkGm(gpOwn, revOwn), gmBU: mkGm(gpBU, revBU), gmROS: mkGm(gpROS, revROS), gmExt: mkGm(gpExt, revExt),
    heads: mkSeries(rawRow(ROW.heads), 'stock', closed), contr: mkSeries(rawRow(ROW.contr), 'stock', closed),
    util: rat(ROW.util, ROW.availH), sub: rat(ROW.sub, ROW.blH),
    availH: F(ROW.availH), chgH: F(ROW.chgH), blH: F(ROW.blH), nwd: F(ROW.nwd),
    lines: LINES.map(L => {
      const o = { k: L.k, n: L.n, s: L.s, rev: F(L.rev), gp: F(L.gp) };
      if (L.head) {
        o.head = mkSeries(rawRow(L.head), 'stock', closed);
        o.util = rat(L.util, L.availH);
        o.sub = rat(L.sub, L.blH);
        o.rate = rat(L.rate, L.blH);
        o.availH = F(L.availH);
        o.blH = F(L.blH);
      }
      return o;
    }),
  };
  D.gm = {
    am: rev.am.map((r, i) => r ? gp.am[i] / r : 0),
    pm: rev.pm.map((r, i) => r ? gp.pm[i] / r : 0),
    tm: arr(ROW.gmTot, COL.tm),
  };
  D.gm.ytd = rev.actYTD ? gp.actYTD / rev.actYTD : 0;
  D.gm.pyYtd = rev.pyYTD ? gp.pyYTD / rev.pyYTD : 0;
  D.gm.tgtYtd = rev.tmYTD ? gp.tmYTD / rev.tmYTD : 0;
  D.gm.fc = rev.forecast ? gp.forecast / rev.forecast : 0;
  D.gm.tgt = rev.tgt ? gp.tgt / rev.tgt : 0;
  return D;
}

function runChecks(d) {
  const out = [], add = (lvl, msg) => out.push({ lvl, msg });
  add('ok', `Meses con ingresos reales: ${d.closedMax} (${MONTHS[0]} a ${MONTHS[d.closedMax - 1]}).`);
  const am = arr(ROW.rev, COL.am); let gap = false; for (let i = d.closedMax; i < 12; i++) if (Math.abs(am[i]) > 1e-6) gap = true;
  if (gap) add('warn', 'Hay ingresos reales en meses posteriores al primer mes vacío: el cierre detectado puede ser incorrecto.');
  const near = (a, b, tol) => Math.abs(a - b) <= Math.max(tol * Math.abs(b), 0.5);
  const sLines = k => d.lines.reduce((s, l) => s + l[k].actYTD, 0);
  near(sLines('rev'), d.rev.actYTD, 0.001)
    ? add('ok', 'Suma de líneas de ingresos = Total Revenue (YTD).')
    : add('warn', `Suma de líneas de ingresos (${f0(sLines('rev'))}) distinta de Total Revenue (${f0(d.rev.actYTD)}).`);
  (() => {
    const s = d.lines.reduce((x, l) => x + l.gp.actYTD, 0);
    near(s, d.gp.actYTD, 0.001)
      ? add('ok', 'Suma de líneas de GP = GP Ejecución (YTD).')
      : add('warn', `Suma de líneas de GP (${f0(s)}) distinta de GP Ejecución (${f0(d.gp.actYTD)}).`);
  })();
  near(d.revOwn.actYTD + d.revExt.actYTD, d.rev.actYTD, 0.005)
    ? add('ok', 'Origen de ingresos (Propio + BU/RSO) = Total Revenue (YTD).')
    : add('warn', `Origen de ingresos (${f0(d.revOwn.actYTD + d.revExt.actYTD)}) distinto de Total Revenue (${f0(d.rev.actYTD)}).`);
  d.gpOrigin && d.gpOrigin.ok
    ? add('ok', `Origen de GP (Propio fila ${d.gpOrigin.own} + BU/RSO filas ${d.gpOrigin.bu}/${d.gpOrigin.ros}) = GP Ejecución (YTD).`)
    : add('warn', `No se ha podido reconciliar el GP por origen (filas ${d.gpOrigin ? `${d.gpOrigin.own}/${d.gpOrigin.bu}/${d.gpOrigin.ros}` : '34/40/46'}) con GP Ejecución (${f0(d.gp.actYTD)}).`);
  const casc = d.gp.tgt + d.des.tgt + d.pre.tgt + d.opex.tgt;
  near(casc, d.ebitda.tgt, 0.002)
    ? add('ok', 'Cascada de objetivos (GP + Desocupación + Preventa + OPEX) = EBITDA objetivo.')
    : add('warn', `La cascada de objetivos suma ${f0(casc)} y el EBITDA objetivo es ${f0(d.ebitda.tgt)}.`);
  const cascY = d.gp.actYTD + d.des.actYTD + d.pre.actYTD + d.opex.actYTD;
  near(cascY, d.ebitda.actYTD, 0.005)
    ? add('ok', 'Cascada real YTD (GP + Desocupación + Preventa + OPEX) = EBITDA real.')
    : add('warn', `Cascada real YTD suma ${f0(cascY)} y EBITDA real es ${f0(d.ebitda.actYTD)}.`);
  [['Ingresos', ROW.rev], ['GP Ejecución', ROW.gp], ['EBITDA', ROW.ebitda]].forEach(([nm, r]) => {
    const x = gv(r, COL.xlAcum), mine = sumTo(arr(r, COL.am), d.closedMax);
    if (x) near(mine, x, 0.001)
      ? add('ok', `${nm}: YTD calculado = columna "Acumulado" del Excel (${f0(x)}).`)
      : add('warn', `${nm}: YTD calculado ${f0(mine)} vs columna "Acumulado" del Excel ${f0(x)}.`);
    const py = sumTo(arr(r, COL.pm), 12);
    if (gv(r, COL.pt)) near(py, gv(r, COL.pt), 0.001) || add('warn', `${nm}: suma de meses FY26 (${f0(py)}) distinta del Total FY26 (${f0(gv(r, COL.pt))}).`);
  });
  [d.rev, d.gp, d.ebitda].forEach(s => { if (!s.tgt) add('warn', 'Falta el objetivo anual (columna Total FY27 TARGETS) en alguna métrica principal.'); });
  const u = d.util.actYTD;
  if (u > 1.5 || u < 0.2) add('warn', `Utilización fuera de rango (${u.toFixed(2)}): ¿está en % en lugar de fracción?`);
  if (d.gp.actYTD > d.rev.actYTD) add('warn', 'El GP supera a los ingresos: revisa las filas mapeadas.');
  return out;
}

/* ─── Formateadores (es-ES, importes en k€) ─── */
const f0 = n => Math.round(n).toLocaleString('es-ES', { useGrouping: 'always' });
const f1 = n => n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fM = n => (n / 1000).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = n => (n * 100).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
const pct0 = n => Math.round(n * 100) + '%';
const sign = n => (n >= 0 ? '+' : '') + f0(n);
const pctSigned = x => (x >= 0 ? '+' : '') + (x * 100).toFixed(1) + '%';
const dRel = (cur, ref, o = {}) => {
  if (!ref) return { cls: 'neu', val: 'n/d' };
  const d = (cur - ref) / Math.abs(ref), good = o.inv ? d <= 0 : d >= 0;
  return { cls: o.neutral ? 'neu' : good ? 'pos' : 'neg', val: (d >= 0 ? '+' : '') + (d * 100).toFixed(1) + '%' };
};
const dPP = (cur, ref, o = {}) => {
  const d = cur - ref, good = o.inv ? d <= 0 : d >= 0, v = Math.round(d * 1000) / 10;
  return { cls: Math.abs(d) < 0.0005 ? 'neu' : good ? 'pos' : 'neg', val: (v >= 0 ? '+' : '') + v.toFixed(1) + ' pp' };
};
const attCls = a => a == null ? 'neu' : a >= TH.ok ? 'pos' : a >= TH.warn ? 'amb' : 'neg';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

/* ─── Utilidad de exportación CSV (RFC 4180 + BOM UTF-8 para Excel) ─── */
function exportCSV(filename, headers, rows) {
  const cell = v => {
    const str = v == null ? '' : String(v);
    return /[",;\n\r]/.test(str) ? '"' + str.replace(/"/g, '""') + '"' : str;
  };
  const csv = '\uFEFF' + [headers.map(cell).join(','), ...rows.map(r => r.map(cell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
