'use strict';
/* ═══════════════════════════════════════════════════════════════
   VIEWS & APP · 8 vistas analíticas, panel de 11 temas, eventos
   ═══════════════════════════════════════════════════════════════ */
const S = {
  view: 'resumen', cut: null, evoM: 'rev', bridgeM: 'rev', bridgeH: 'ytd', pylCas: 'ytd',
  lineM: 'rev', line: 'tot', sort: { k: 'actYTD', dir: -1 },
  sigAll: false, editSig: null, sim: null, simM: 'rev', datosM: 'rev', capTeam: 'lines', file: null,
};
const VIEW_META = [
  { k: 'resumen',    num: '01', folio: '002', title: 'Resumen ejecutivo' },
  { k: 'puente',     num: '02', folio: '008', title: 'Puente vs objetivo' },
  { k: 'pyl',        num: '03', folio: '014', title: 'P&L y cascada' },
  { k: 'lineas',     num: '04', folio: '020', title: 'Líneas de negocio' },
  { k: 'calidad',    num: '05', folio: '028', title: 'Calidad del crecimiento' },
  { k: 'capacidad',  num: '06', folio: '034', title: 'Capacidad y personas' },
  { k: 'escenarios', num: '07', folio: '040', title: 'Escenarios' },
  { k: 'datos',      num: '08', folio: '046', title: 'Datos y calidad' },
];
const MET = { rev: 'Ingresos', gp: 'GP Ejecución', ebitda: 'EBITDA' };
const metSeries = m => D[m];
const setView = (id, html) => { const el = $('#v-' + id); el.innerHTML = html; return el; };
const hd = (numStr, t, sub, ctrl) => `<div class="page-hd"><div class="page-hd-left"><p class="kicker">${numStr} — Análisis BU</p><h1>${t}</h1><p class="sub">${sub}</p></div>${ctrl ? `<div class="ctrls">${ctrl}</div>` : ''}</div>`;

let NOTES = {};
try { NOTES = JSON.parse(localStorage.getItem('bu-signal-notes') || '{}') || {}; } catch (e) { NOTES = {}; }
const saveNotes = () => { try { localStorage.setItem('bu-signal-notes', JSON.stringify(NOTES)); } catch (e) {} };

/* ─── Motor de señales ─── */
function signals(d) {
  const out = [], n = d.closed, add = (id, t, x) => out.push({ id, t, x });
  const T_OK = n <= 3 ? .9 : n <= 6 ? .93 : .97, T_LO = n <= 3 ? .8 : n <= 6 ? .85 : .9, T_HI = n <= 3 ? 1.25 : n <= 6 ? 1.18 : 1.12;
  const conf = n <= 3 ? 'baja' : n <= 6 ? 'moderada' : n <= 9 ? 'buena' : 'alta';
  const rA = d.rev.forecast / d.rev.tgt, gA = d.gp.forecast / d.gp.tgt, eA = d.ebitda.forecast / d.ebitda.tgt;
  const mq = Math.min(4, Math.ceil(n / 3) + 1);
  if (rA >= 1 && gA >= 1 && eA >= 1) add('cierre', 'green', `Las tres métricas cierran por encima del objetivo en el forecast: ingresos ${pct0(rA)}, GP ${pct0(gA)} y EBITDA ${pct0(eA)} (confianza ${conf}).`);
  else if (rA < T_LO || eA < T_LO) add('cierre', 'red', `Cierre en riesgo: ingresos al ${pct0(rA)} y EBITDA al ${pct0(eA)} del objetivo. Brecha de ingresos de ${fM(Math.abs(d.rev.tgt - d.rev.forecast))} M€ (confianza ${conf}).`);
  else if (rA < T_OK || eA < T_OK) add('cierre', 'amber', `Trayectoria mixta: ingresos ${pct0(rA)}, EBITDA ${pct0(eA)} del objetivo. Seguimiento prioritario en Q${mq}.`);
  [['ingresos', d.rev], ['GP', d.gp], ['EBITDA', d.ebitda]].forEach(([nm, s]) => {
    if (s.att != null && s.att < TH.warn) add('ytd-' + nm, s.att < .9 ? 'red' : 'amber', `${nm[0].toUpperCase() + nm.slice(1)} YTD al ${pct0(s.att)} del presupuesto (${f0(s.actYTD)} vs ${f0(s.tmYTD)} k€).`);
  });
  const gmY = d.gm.ytd, gmP = d.gm.pyYtd, u = d.util.actYTD;
  if (gA > T_HI) {
    if (u > .93 && u < 1.5) add('gp', 'amber', `GP al ${pct0(gA)} del objetivo con utilización ${pct(u)}: crecimiento exigente, valida que el margen ${pct(gmY)} aguante.`);
    else if (gmY > gmP * 1.04) add('gp', 'green', `GP al ${pct0(gA)} del objetivo con mejora de margen (${pct(gmY)} vs ${pct(gmP)} en FY26): crecimiento de calidad.`);
    else add('gp', 'amber', `GP al ${pct0(gA)} del objetivo (confianza ${conf}): ¿mix favorable o costes diferidos? Revisar en el cierre de Q${mq}.`);
  } else if (gA < T_LO) add('gp', 'red', `GP en riesgo: ${pct0(gA)} del objetivo, brecha de ${fM(Math.abs(d.gp.tgt - d.gp.forecast))} M€. Revisar cobertura y tarifa.`);
  const streak = (s, thr) => { let k = 0; for (let i = d.closed - 1; i >= 0; i--) { if (s.tm[i] > 0 && s.am[i] / s.tm[i] < thr) k++; else break; } return k; };
  d.lines.forEach(l => [['rev', 'ingresos'], ['gp', 'GP']].forEach(([k, nm]) => {
    const s = l[k]; if (s.att == null || s.tmYTD < 30) return;
    if (s.att < TH.warn) { const st = streak(s, .9); add(`l-${l.k}-${k}`, s.att < .9 ? 'red' : 'amber', `${l.n}: ${nm} al ${pct0(s.att)} del presupuesto YTD (${f0(s.actYTD)} vs ${f0(s.tmYTD)} k€)${st >= 2 ? `, ${st} meses seguidos por debajo del 90%` : ''}.`); }
  }));
  const best = d.lines.filter(l => l.rev.att != null && l.rev.tmYTD > 100).sort((a, b) => b.rev.att - a.rev.att)[0];
  if (best && best.rev.att >= 1.1) add('best', 'green', `${best.n} lidera: ingresos al ${pct0(best.rev.att)} del presupuesto YTD (${sign(best.rev.actYTD - best.rev.tmYTD)} k€) y GP al ${pct0(best.gp.att || 0)}.`);
  const lm = d.lines.filter(l => l.gp.lastTm > 20 && l.gp.last / l.gp.lastTm < .6);
  if (lm.length) {
    const w = lm.reduce((a, b) => b.gp.last / b.gp.lastTm < a.gp.last / a.gp.lastTm ? b : a), g = w.gp;
    const prevBad = n >= 2 && g.tm[n - 2] > 20 && g.am[n - 2] / g.tm[n - 2] < .6, cum = w.rev.actYTD > 0 ? g.actYTD / w.rev.actYTD : 0;
    add('lastm', prevBad || cum < .1 ? 'red' : 'amber', `${w.n}: GP de ${MONTHS[n - 1]} ${f0(g.last)} k€ vs objetivo ${f0(g.lastTm)} k€ (${pct0(g.last / g.lastTm)}). ${prevBad ? 'Segundo mes consecutivo: señal estructural.' : 'Mes suelto, acumulado de la línea con margen ' + pct(cum) + ': puede ser desfase de reconocimiento en proyectos a precio cerrado. Confirmar en detalle de proyecto.'}`);
  }
  d.lines.filter(l => l.util).forEach(l => { const m = UTIL_MAX[l.k]; if (m && l.util.actYTD > m && l.util.actYTD < 1.5) add('u-' + l.k, 'red', `${l.n}: utilización ${pct(l.util.actYTD)}, por encima del umbral de ${pct0(m)}. Riesgo de sobrecarga: contratar o redistribuir.`); });
  if (u > .93 && u < 1.5) add('u-bu', 'amber', `Utilización de la BU ${pct(u)}: poco margen de maniobra, vigilar picos y subcontratación.`);
  const dsub = d.sub.actYTD - d.sub.pyYTD;
  if (dsub > .02) add('sub', 'amber', `Subcontratación ${pct(d.sub.actYTD)} (${(dsub * 100).toFixed(1)} pp más que en FY26): el mix externo comprime el margen.`);
  [['Preventa', d.pre], ['Desocupación', d.des], ['OPEX', d.opex]].forEach(([nm, s]) => { if (s.att != null && s.att > 1.08 && Math.abs(s.tmYTD) > 50) add('c-' + nm, 'amber', `${nm}: ${f0(-s.actYTD)} k€ de coste YTD, un ${pct0(s.att - 1)} por encima del presupuesto (${f0(-s.tmYTD)} k€).`); });
  const rg = d.rev.pyYTD > 0 ? d.rev.actYTD / d.rev.pyYTD - 1 : 0, gg = d.gp.pyYTD > 0 ? d.gp.actYTD / d.gp.pyYTD - 1 : 0;
  if (rg > .05 && gg > rg * 1.2) add('cal', 'green', `Crecimiento de calidad: el GP crece ${pct(gg)} frente a ${pct(rg)} de los ingresos.`);
  else if (rg > .05 && gg < rg * .6 && n >= 4) add('cal', 'amber', `Compresión de margen: ingresos ${pctSigned(rg)} pero GP ${pctSigned(gg)}. Revisar mix y eficiencia por línea.`);
  add('fc', 'blue', `Forecast de ingresos: run-rate estacional ${fM(d.rev.forecast)} M€, YTD + presupuesto restante ${fM(d.rev.fcBud)} M€, objetivo ${fM(d.rev.tgt)} M€. Confianza ${conf} con ${n} meses cerrados.`);
  const ord = { red: 0, amber: 1, green: 2, blue: 3 };
  return out.sort((a, b) => ord[a.t] - ord[b.t]);
}
function signalsHtml(d) {
  const all = signals(d), shown = S.sigAll ? all : all.slice(0, 5);
  const html = shown.map(s => {
    const key = d.closed + '|' + s.id, note = NOTES[key], edit = S.editSig === s.id;
    return `<div class="sig ${s.t}"><div class="sig-row"><span class="sig-mark" aria-hidden="true"></span><span>${esc(s.x)}</span><button class="sig-btn" type="button" data-act="signote" data-id="${esc(s.id)}" title="Añadir contexto" aria-label="Añadir contexto">✎</button></div>${note && !edit ? `<div class="sig-note">Contexto: ${esc(note)} <button class="sig-btn" type="button" data-act="sigdel" data-id="${esc(s.id)}" aria-label="Quitar contexto">✕</button></div>` : ''}${edit ? `<div class="sig-edit"><input type="text" id="sig-in" value="${esc(note || '')}" placeholder="Ej.: previsto en plan" maxlength="200"><button class="ed-btn pri" type="button" data-act="sigsave" data-id="${esc(s.id)}">Guardar</button></div>` : ''}</div>`;
  }).join('');
  return `<div class="sig-list">${html}</div>${all.length > 5 ? `<div style="margin-top:10px"><button class="linkbtn" type="button" data-act="sigmore">${S.sigAll ? 'Ver menos' : `Ver las ${all.length} señales`}</button></div>` : ''}`;
}

/* ═══ 01 RESUMEN EJECUTIVO ═══ */
function vResumen() {
  const d = D, n = d.closed, rev = d.rev, gp = d.gp, eb = d.ebitda;
  const fcA = rev.tgt ? rev.forecast / rev.tgt : 0;
  const ownRev = d.revOwn.actYTD, extRev = d.revExt.actYTD;
  const revTotOrig = ownRev + extRev || rev.actYTD || 1;
  const ownMix = clamp(ownRev / revTotOrig, 0, 1), extMix = clamp(extRev / revTotOrig, 0, 1);
  const hasGmOrig = !!(d.gpOrigin && d.gpOrigin.ok);
  const ownGmStr = hasGmOrig && ownRev ? pct(d.gmOwn.ytd) : 'n/d';
  const extGmStr = hasGmOrig && extRev ? pct(d.gmExt.ytd) : 'n/d';
  const revSplitLede = (ownRev || extRev)
    ? `: <b>${fM(ownRev)} M€</b> propios${hasGmOrig && ownRev ? ` (margen <b>${ownGmStr}</b>)` : ''} y <b>${fM(extRev)} M€</b> subcontratados BU/RSO${hasGmOrig && extRev ? ` (margen <b>${extGmStr}</b>)` : ''}, alcanzando`
    : ' con';

  const ownTip = tipRows('Revenue propio · YTD', [
    { c: C.real, l: 'Ingresos propios', v: `${f0(ownRev)} k€ (${fM(ownRev)} M€)` },
    { l: 'Peso s/total', v: pct(ownMix) },
    { l: 'vs ' + PY, ...dRel(ownRev, d.revOwn.pyYTD) },
    hasGmOrig && { l: 'GP propio', v: `${f0(d.gpOwn.actYTD)} k€` },
    hasGmOrig && ownRev ? { l: '%GM propio', v: `${ownGmStr}${d.revOwn.pyYTD ? ' (' + dPP(d.gmOwn.ytd, d.gmOwn.pyYtd).val + ')' : ''}`, cls: d.revOwn.pyYTD ? dPP(d.gmOwn.ytd, d.gmOwn.pyYtd).cls : 'neu' } : null,
  ]);
  const extTip = tipRows('Subcontratado (BU/RSO) · YTD', [
    { c: C.tgt, l: 'Ingresos BU/RSO', v: `${f0(extRev)} k€ (${fM(extRev)} M€)` },
    { l: 'Peso s/total', v: pct(extMix) },
    { l: 'vs ' + PY, ...dRel(extRev, d.revExt.pyYTD) },
    hasGmOrig && { l: 'GP BU/RSO', v: `${f0(d.gpExt.actYTD)} k€` },
    hasGmOrig && extRev ? { l: '%GM BU/RSO', v: `${extGmStr}${d.revExt.pyYTD ? ' (' + dPP(d.gmExt.ytd, d.gmExt.pyYtd).val + ')' : ''}`, cls: d.revExt.pyYTD ? dPP(d.gmExt.ytd, d.gmExt.pyYtd).cls : 'neu' } : null,
    { l: '· Otras BU', v: `${f0(d.revBU.actYTD)} k€${hasGmOrig && d.revBU.actYTD ? ' · GM ' + pct(d.gmBU.ytd) : ''}` },
    { l: '· RSO', v: `${f0(d.revROS.actYTD)} k€${hasGmOrig && d.revROS.actYTD ? ' · GM ' + pct(d.gmROS.ytd) : ''}` },
  ]);

  const heroRevSplit = (ownRev || extRev) ? `<div class="kpi-subsplit">
    <div class="kpi-subsplit-row" data-tip="${esc(ownTip)}"><span class="lbl"><i class="k-dot" style="background:var(--violet)"></i>Propio (${pct0(ownMix)})</span><span class="val">${fM(ownRev)}M${hasGmOrig && ownRev ? `<span class="gm">GM ${ownGmStr}</span>` : ''}</span></div>
    <div class="kpi-subsplit-row" data-tip="${esc(extTip)}"><span class="lbl"><i class="k-dot" style="background:var(--vermilion)"></i>BU/RSO (${pct0(extMix)})</span><span class="val">${fM(extRev)}M${hasGmOrig && extRev ? `<span class="gm">GM ${extGmStr}</span>` : ''}</span></div>
  </div>` : '';

  const cardRevSplit = (ownRev || extRev) ? `<div class="k-split">
    <div class="k-split-hd"><span>Propio vs BU/RSO</span><span>Imp. · %GM</span></div>
    <div class="k-split-bar" role="img" aria-label="Propio ${pct0(ownMix)} frente a subcontratado BU/RSO ${pct0(extMix)}">
      <span class="k-split-seg own" data-w="${(ownMix * 100).toFixed(1)}"></span>
      <span class="k-split-seg ext" data-w="${(extMix * 100).toFixed(1)}"></span>
    </div>
    <div class="k-split-row" data-tip="${esc(ownTip)}"><span class="lbl"><i class="k-dot" style="background:var(--violet)"></i>Propio <span class="k-mix">${pct0(ownMix)}</span></span><span class="val">${fM(ownRev)}M<span class="k-gm">${ownGmStr}</span></span></div>
    <div class="k-split-row" data-tip="${esc(extTip)}"><span class="lbl"><i class="k-dot" style="background:var(--vermilion)"></i>BU/RSO <span class="k-mix">${pct0(extMix)}</span></span><span class="val">${fM(extRev)}M<span class="k-gm">${extGmStr}</span></span></div>
  </div>` : '';

  const kpiCell = (val, cap, delta, cls, trend, sub) => `<div class="kpi-cell"><div class="kpi-num-row"><span class="kpi-num num">${val}</span>${trend || ''}</div><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span>${sub || ''}</div>`;
  const hero = `<section class="hero-spread">
    <div class="hero-copy">
      <p class="kicker">01 — Informe Ejecutivo · ${FY} · Cierre a ${d.monthLabel} (${n} de 12 meses)</p>
      <h1 class="headline-display">Resumen de resultados BU Data &amp; Analytics AI.</h1>
      <hr class="rule-strong" style="margin:4px 0">
      <p class="lede">La unidad ha facturado <b>${fM(rev.actYTD)} M€</b>${rev.att != null ? ` (<b>${pct0(rev.att)}</b> del presupuesto YTD)` : ''}${revSplitLede} un EBITDA de <b>${fM(eb.actYTD)} M€</b>. El forecast de cierre estacional se sitúa en <b>${fM(rev.forecast)} M€</b> (${pct0(fcA)} del objetivo anual).</p>
    </div>
    <div class="hero-rot-col">
      <p class="micro-upper" style="margin-bottom:8px">Cumplimiento YTD vs presupuesto (%)</p>
      <div id="hero-rot"></div>
    </div>
    <div class="hero-kpi-strip" aria-label="Cifras clave">
      ${kpiCell(`${fM(rev.actYTD)} M€`, 'Ingresos acumulados YTD', `${rev.att != null ? pct0(rev.att) + ' vs ppto · ' : ''}${dRel(rev.actYTD, rev.pyYTD).val} vs ${PY}`, attCls(rev.att), trendRel(rev.actYTD, rev.pyYTD, { lbl: PY + ' YTD', title: 'Ingresos YTD' }), heroRevSplit)}
      ${kpiCell(`${fM(gp.actYTD)} M€`, `GP Ejecución (%GM ${pct(d.gm.ytd)})`, `${gp.att != null ? pct0(gp.att) + ' vs ppto · ' : ''}${dRel(gp.actYTD, gp.pyYTD).val} vs ${PY}`, attCls(gp.att), trendRel(gp.actYTD, gp.pyYTD, { lbl: PY + ' YTD', title: 'GP Ejecución YTD' }))}
      ${kpiCell(`${fM(eb.actYTD)} M€`, 'EBITDA de Servicios YTD', `${eb.att != null ? pct0(eb.att) + ' vs ppto · ' : ''}${dRel(eb.actYTD, eb.pyYTD).val} vs ${PY}`, attCls(eb.att), trendRel(eb.actYTD, eb.pyYTD, { lbl: PY + ' YTD', title: 'EBITDA YTD' }))}
      ${kpiCell(`${fM(rev.forecast)} M€`, 'Forecast ingresos cierre FY', `${pct0(fcA)} del objetivo (${fM(rev.tgt)} M€)`, fcA >= 1 ? 'pos' : fcA >= TH.warn ? 'amb' : 'neg', trendRel(rev.forecast, rev.pyTot, { lbl: 'cierre ' + PY, title: 'Forecast cierre vs ' + PY }))}
    </div>
  </section>`;

  const kp = (lbl, icon, s, extra, split) => kpiCard({
    lbl, icon, val: `${fM(s.actYTD)}<span class="u">M€</span>`, trend: trendRel(s.actYTD, s.pyYTD, { lbl: PY + ' YTD', title: lbl }), spark: sparkline(s.am, n, 'bar', s.tm),
    rows: [
      { lbl: 'vs Ppto YTD', val: s.att != null ? pct(s.att) : 'n/d', cls: attCls(s.att) },
      { lbl: 'vs ' + PY, ...dRel(s.actYTD, s.pyYTD) },
      { lbl: 'Forecast cierre', val: s.tgt ? pct0(s.forecast / s.tgt) + ' obj.' : 'n/d', cls: s.forecast >= s.tgt ? 'pos' : 'amb' }
    ].concat(extra || []),
    split,
    bar: s.att != null ? { p: s.att, l: 'Real ' + fM(s.actYTD) + 'M', r: 'Ppto ' + fM(s.tmYTD) + 'M' } : null,
  });

  const kpis = [
    kp('Ingresos', ICON.eur, rev, null, cardRevSplit),
    kp('GP Ejecución', ICON.gp, gp, [{ lbl: '%GM', val: pct(d.gm.ytd), cls: 'neu' }]),
    kp('EBITDA Servicios', ICON.eb, eb, [{ lbl: '% s/ingresos', val: pct(eb.actYTD / rev.actYTD), cls: 'neu' }]),
    kpiCard({ lbl: '%GM Ejecución', icon: ICON.pc, val: pct(d.gm.ytd), trend: trendPP(d.gm.ytd, d.gm.pyYtd, { lbl: PY + ' YTD', title: '%GM Ejecución' }), spark: sparkline(d.gm.am, n, 'line'), rows: [{ lbl: 'vs Ppto YTD', ...dPP(d.gm.ytd, d.gm.tgtYtd) }, { lbl: 'vs ' + PY, ...dPP(d.gm.ytd, d.gm.pyYtd) }, { lbl: 'Ppto anual', val: pct(d.gm.tgt), cls: 'neu' }] }),
    kpiCard({ lbl: 'Utilización', icon: ICON.u, val: pct(d.util.actYTD), trend: trendPP(d.util.actYTD, d.util.pyYTD, { lbl: PY + ' YTD', title: 'Utilización' }), spark: sparkline(d.util.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dPP(d.util.actYTD, d.util.pyYTD) }, { lbl: 'Horas facturadas', val: f0(d.chgH.actYTD / 1000) + ' k h', cls: 'neu' }] }),
    kpiCard({ lbl: `Heads (${d.monthLabel})`, icon: ICON.pp, val: `${f0(d.heads.actYTD)}<span class="u">FTE</span>`, trend: trendRel(d.heads.actYTD, d.heads.pyYTD, { lbl: PY, neutral: true, title: 'Headcount' }), spark: sparkline(d.heads.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dRel(d.heads.actYTD, d.heads.pyYTD, { neutral: true }) }, { lbl: 'Contractors', val: f0(d.contr.actYTD), cls: 'neu' }] }),
  ].join('');

  const lineBullets = d.lines.map(l => {
    const rv = l.rev, gpL = l.gp, gmL = rv.actYTD ? gpL.actYTD / rv.actYTD : 0;
    const att = rv.att, mix = rev.actYTD ? rv.actYTD / rev.actYTD : 0;
    const w = att != null ? clamp(att / 1.3, 0, 1) * 100 : (mix * 100);
    const pyRatio = rv.pyYTD && rv.tmYTD ? clamp((rv.pyYTD / rv.tmYTD) / 1.3, 0, 1) * 100 : null;
    const cls = att == null ? 'ok' : att >= TH.ok ? 'pos' : att >= TH.warn ? 'warn' : 'bad';
    const tag = att != null ? `<span class="status-tag ${attCls(att)}">${pct0(att)} ppto</span>` : `<span class="status-tag neu">${(mix * 100).toFixed(0)}% mix</span>`;
    return `<div class="cap-b-row is-click" data-act="gotoline" data-val="${l.k}" tabindex="0" role="button" aria-label="Ver detalle de ${esc(l.n)}">
      <div class="cap-b-hd"><span class="cap-b-name">${esc(l.n)} <span class="mono-meta">(${(mix * 100).toFixed(0)}% mix)</span></span><span class="cap-b-meta"><b>${f0(rv.actYTD)} k€</b>${tag}</span></div>
      <div class="cap-b-track">
        <div class="cap-b-fill ${cls}" data-w="${w.toFixed(1)}"></div>
        ${pyRatio != null ? `<div class="cap-b-py" style="left:${pyRatio.toFixed(1)}%" title="${PY} YTD ÷ Ppto: ${pct0(rv.pyYTD / rv.tmYTD)}"></div>` : ''}
        ${att != null ? `<div class="cap-b-thr" style="left:${(100 / 1.3).toFixed(1)}%" title="100% presupuesto"></div>` : ''}
      </div>
      <div class="cap-b-sub"><span>Ppto ${rv.tmYTD ? f0(rv.tmYTD) + ' k€' : 'n/d'} · %GM ${pct(gmL)}</span><span class="${dRel(rv.actYTD, rv.pyYTD).cls}">${dRel(rv.actYTD, rv.pyYTD).val} vs ${PY} · clic para ir a línea →</span></div>
    </div>`;
  }).join('');

  const el = setView('resumen', hero +
    `<div class="g-kpi">${kpis}</div>
    <div class="g g-21">
      <div class="card">
        <div class="card-hd"><h3>Evolución acumulada</h3>${segHtml('evoM', S.evoM, [['rev', 'Ingresos'], ['gp', 'GP'], ['ebitda', 'EBITDA']])}</div>
        <div class="chart" id="c-evo"></div>
        <div id="lg-evo"></div>
        <div class="insight" id="evo-ins"></div>
        <div id="cap-evo"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Qué mirar hoy</h3><span class="meta" id="sig-n"></span></div>
        <div id="sigs"></div>
      </div>
    </div>
    <div class="card" style="margin-top:24px">
      <div class="card-hd"><h3>Cumplimiento YTD por línea de negocio</h3>${legend([{ t: 'bar', c: C.pos, l: 'En objetivo (≥98%)' }, { t: 'line', c: C.txt, l: '100% Ppto' }, { t: 'line', c: C.tgt, l: 'Ritmo ' + PY }])}</div>
      <div class="g g-2" style="margin-top:8px">${lineBullets}</div>
    </div>
    <div class="card" style="margin-top:24px">
      <div class="card-hd"><h3>Evolución mensual</h3>${legend([{ t: 'bar', c: C.real, l: 'Real' }, { t: 'line', c: C.tgt, l: 'Presupuesto' }, { t: 'dash', c: C.py, l: PY }])}</div>
      <div class="g g-2" style="margin-top:10px">
        <div><div class="micro-upper" style="margin-bottom:6px">Ingresos (k€)</div><div class="chart" id="c-m1"></div></div>
        <div><div class="micro-upper" style="margin-bottom:6px">Gross Profit Ejecución (k€)</div><div class="chart" id="c-m2"></div></div>
        <div><div class="micro-upper" style="margin-bottom:6px">% Gross Margin Ejecución</div><div class="chart" id="c-m3"></div></div>
        <div><div class="micro-upper" style="margin-bottom:6px">EBITDA Servicios (k€)</div><div class="chart" id="c-m4"></div></div>
      </div>
    </div>`);

  fillBars(el);
  renderRotatedKpiBars($('#hero-rot'), [
    { label: 'Ingresos', val: rev.att || 0, sub: `${fM(rev.actYTD)}M`, realTxt: `${fM(rev.actYTD)} M€`, tgtTxt: `${fM(rev.tmYTD)} M€` },
    { label: 'GP Ejecución', val: gp.att || 0, sub: `${fM(gp.actYTD)}M`, realTxt: `${fM(gp.actYTD)} M€`, tgtTxt: `${fM(gp.tmYTD)} M€` },
    { label: 'EBITDA', val: eb.att || 0, sub: `${fM(eb.actYTD)}M`, realTxt: `${fM(eb.actYTD)} M€`, tgtTxt: `${fM(eb.tmYTD)} M€` },
  ]);

  const s = metSeries(S.evoM), e = evoChart($('#c-evo'), s, { name: MET[S.evoM], fcLabel: 'Forecast' });
  $('#lg-evo').innerHTML = legend([
    { t: 'line', c: C.real, l: 'Real' }, { t: 'dash', c: C.real, l: 'Forecast estacional' },
    { t: 'band', c: C.real, l: 'Rango ±1σ' }, { t: 'line', c: C.tgt, l: s.hasTm ? 'Presupuesto acumulado' : 'Objetivo anual' },
    { t: 'dash', c: C.py, l: PY }
  ]);
  const fcEnd = s.forecast, gap = fcEnd - s.tgt;
  $('#evo-ins').innerHTML = `<b>${MET[S.evoM]}</b>: cierre previsto de <b>${fM(fcEnd)} M€</b> (${pct0(fcEnd / s.tgt)} del objetivo, <b class="${gap >= 0 ? 'pos' : 'neg'}">${sign(gap)} k€</b>)${s.fcBud ? `. Con el presupuesto restante cerraría en <b>${fM(s.fcBud)} M€</b>` : ''}. El rango ±1σ (variabilidad mensual vs ${PY}, mínimo 3%) acota la incertidumbre.`;
  attachFigureTable($('#cap-evo'), {
    fig: 'FIG. 01', caption: `Serie acumulada de ${MET[S.evoM]} (k€) y proyección ±1σ a cierre de ${d.monthLabel}.`,
    csvName: `bu-evolucion-${S.evoM}-${d.monthLabel}.csv`,
    headers: ['Mes', 'Real / Forecast (k€)', 'Presupuesto acum. (k€)', `${PY} acum. (k€)`],
    rows: MONTHS.map((m, i) => [m, i < n ? f0(e.real[i]) : f0(e.fc[i]) + ' (FC)', e.tgt[i] != null ? f0(e.tgt[i]) : 'n/d', f0(e.py[i])])
  });

  $('#sigs').innerHTML = signalsHtml(d);
  $('#sig-n').textContent = signals(d).length + ' señales';
  const base = { closed: n };
  monthlyChart($('#c-m1'), { ...base, real: rev.am, tgt: rev.tm, py: rev.pm, kind: 'bar', fmt: f0, ax: axK, name: 'Ingresos' });
  monthlyChart($('#c-m2'), { ...base, real: gp.am, tgt: gp.tm, py: gp.pm, kind: 'bar', fmt: f0, ax: axK, name: 'GP Ejecución' });
  monthlyChart($('#c-m3'), { ...base, real: d.gm.am, tgt: d.gm.tm, py: d.gm.pm, kind: 'line', fmt: pct, ax: axP, name: '% Gross Margin' });
  monthlyChart($('#c-m4'), { ...base, real: eb.am, tgt: eb.tm, py: eb.pm, kind: 'bar', fmt: f0, ax: axK, name: 'EBITDA' });
}

/* ═══ 02 PUENTE VS OBJETIVO ═══ */
function bridgeData(m, h) {
  const d = D, mk = (label, val, tip) => ({ label, val, type: 'delta', tip });
  const comps = m === 'ebitda' ? [['GP Ejecución', d.gp], ['Desocupación', d.des], ['Preventa', d.pre], ['OPEX', d.opex]] : d.lines.map(l => [l.n, l[m]]);
  const tot = d[m];
  const cfg = {
    ytd: { a: 'Ppto YTD', b: 'Real YTD', A: tot.tmYTD, B: tot.actYTD, f: s => s.actYTD - s.tmYTD, ref: s => s.tmYTD, cur: s => s.actYTD, rl: 'Ppto YTD', cl: 'Real YTD' },
    fc: { a: 'Objetivo FY', b: 'Forecast', A: tot.tgt, B: tot.forecast, f: s => s.forecast - s.tgt, ref: s => s.tgt, cur: s => s.forecast, rl: 'Objetivo', cl: 'Forecast' },
    fb: { a: 'Objetivo FY', b: 'YTD + ppto rest.', A: tot.tgt, B: tot.fcBud, f: s => (s.fcBud || 0) - s.tgt, ref: s => s.tgt, cur: s => s.fcBud || 0, rl: 'Objetivo', cl: 'YTD + ppto restante' }
  }[h];
  const steps = [{ label: cfg.a, val: cfg.A, type: 'anchor', color: C.tgt }];
  let acc = 0;
  comps.forEach(([nm, s]) => {
    const v = cfg.f(s); acc += v;
    steps.push(mk(nm, v, tipRows(nm, [{ l: cfg.cl, v: f0(cfg.cur(s)) + ' k€' }, { l: cfg.rl, v: f0(cfg.ref(s)) + ' k€' }, { l: 'Efecto', v: sign(v) + ' k€', cls: v >= 0 ? 'pos' : 'neg' }])));
  });
  const res = (cfg.B - cfg.A) - acc;
  if (Math.abs(res) > Math.abs(cfg.A) * 0.004) steps.push(mk('Otros / ajuste', res, tipRows('Otros / ajuste', [{ l: 'Efecto', v: sign(res) + ' k€' }, { l: 'Origen', v: 'cada partida extrapola con su propio ritmo' }])));
  steps.push({ label: cfg.b, val: cfg.B, type: 'anchor', color: C.real });
  return { steps, gap: cfg.B - cfg.A, A: cfg.A, B: cfg.B, cfg };
}
function vPuente() {
  const d = D, n = d.closed, m = S.bridgeM, h = S.bridgeH, tot = d[m], rem = 12 - n;
  const b = bridgeData(m, h);
  const deltas = b.steps.filter(s => s.type === 'delta');
  const worst = deltas.slice().sort((x, y) => x.val - y.val), best = worst[worst.length - 1];
  const kpiCell = (val, cap, delta, cls) => `<div class="kpi-cell"><span class="kpi-num num">${val}</span><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;

  const strip = `<section class="cap-strip" aria-label="Resumen de desviación">
    ${kpiCell(`${fM(b.A)} M€`, b.cfg.a, `${MET[m]} · referencia`, 'neu')}
    ${kpiCell(`${fM(b.B)} M€`, b.cfg.b, `${pct0(b.A ? b.B / b.A : 0)} sobre referencia`, attCls(b.A ? b.B / b.A : null))}
    ${kpiCell(`${sign(b.gap)} k€`, 'Desviación neta', `${b.A ? pctSigned(b.gap / b.A) : 'n/d'} vs ${b.cfg.rl}`, b.gap >= 0 ? 'pos' : 'neg')}
    ${kpiCell(best ? `${sign(best.val)} k€` : 'n/d', best ? `Mayor impulso: ${best.label}` : 'Motor', worst[0] ? `Mayor lastre: ${worst[0].label} (${sign(worst[0].val)} k€)` : '', best && best.val >= 0 ? 'pos' : 'neg')}
  </section>`;

  let paceHtml = '';
  if (rem > 0) {
    const need = (tot.tgt - tot.actYTD) / rem, cur = tot.actYTD / n, plan = tot.hasTm ? tot.tmRest / rem : null, pyr = sumFrom(tot.pm, n) / rem;
    const tl = (l, v, s, cls) => `<div class="tile"><div class="tl">${l}</div><div class="tv ${cls || ''}">${f0(v)} k€</div><div class="ts">${s}</div></div>`;
    const vs = cur ? need / cur - 1 : 0;
    const paceItems = [
      { label: 'Necesario para objetivo', v: need, cls: vs > .05 ? 'bad' : vs < -.05 ? 'pos' : 'warn', sub: `${vs >= 0 ? '+' : ''}${(vs * 100).toFixed(0)}% vs ritmo actual` },
      { label: 'Ritmo actual YTD', v: cur, cls: 'ok', sub: `media de ${n} meses cerrados` },
      plan != null ? { label: 'Presupuesto restante', v: plan, cls: 'ok', sub: `${((plan / cur - 1) >= 0 ? '+' : '') + ((plan / cur - 1) * 100).toFixed(0)}% vs ritmo actual` } : null,
      { label: PY + ' mismos meses', v: pyr, cls: 'ok', sub: `${((pyr / cur - 1) >= 0 ? '+' : '') + ((pyr / cur - 1) * 100).toFixed(0)}% vs ritmo actual` },
    ].filter(Boolean);
    const pMax = Math.max(1, ...paceItems.map(x => Math.abs(x.v))) * 1.1;
    const paceBars = paceItems.map(it => {
      const w = clamp(Math.max(0, it.v) / pMax, 0, 1) * 100;
      const curP = clamp(Math.max(0, cur) / pMax, 0, 1) * 100;
      return `<div class="cap-b-row">
        <div class="cap-b-hd"><span class="cap-b-name">${esc(it.label)}</span><span class="cap-b-meta"><b>${f0(it.v)} k€/mes</b></span></div>
        <div class="cap-b-track"><div class="cap-b-fill ${it.cls}" data-w="${w.toFixed(1)}"></div><div class="cap-b-thr" style="left:${curP.toFixed(1)}%" title="Ritmo actual YTD: ${f0(cur)} k€"></div></div>
        <div class="cap-b-sub"><span>${it.sub}</span><span>línea vertical = ritmo YTD</span></div>
      </div>`;
    }).join('');
    paceHtml = `<div class="card">
      <div class="card-hd"><h3>Ritmo mensual necesario · ${MET[m]}</h3><span class="meta">${rem} meses restantes</span></div>
      <div class="cap-bullets">${paceBars}</div>
      <div class="tiles" style="margin-top:16px">${tl('Necesario/mes', need, `${vs >= 0 ? '+' : ''}${(vs * 100).toFixed(0)}% vs actual`, vs > .05 ? 'neg' : vs < -.05 ? 'pos' : 'amb')}${tl('Ritmo YTD', cur, `${n} meses`)}${plan != null ? tl('Ppto restante', plan, `${rem} meses`) : ''}${tl(PY + ' resto', pyr, 'estacional')}</div>
    </div>`;
  } else {
    paceHtml = `<div class="card"><div class="card-hd"><h3>Ejercicio cerrado</h3><span class="meta">12 de 12 meses</span></div><div class="insight">Los 12 meses de ${FY} están cerrados: la desviación final es <b>${sign(b.gap)} k€</b> frente al objetivo anual.</div></div>`;
  }

  const lbl = { ytd: 'Real YTD vs presupuesto YTD', fc: 'Forecast run-rate vs objetivo anual', fb: 'YTD + presupuesto restante vs objetivo anual' }[h];
  const el = setView('puente', hd('02', 'Puente de desviación vs objetivo', 'Qué partidas explican la diferencia entre lo planificado y lo esperado y cómo evoluciona la brecha mes a mes.',
    segHtml('bridgeM', m, [['rev', 'Ingresos'], ['gp', 'GP Ejec.'], ['ebitda', 'EBITDA']]) + segHtml('bridgeH', h, [['ytd', 'Hasta hoy'], ['fc', 'Cierre (run-rate)'], ['fb', 'Cierre (ppto restante)']])) +
    strip +
    `<div class="g g-21">
      <div class="card"><div class="card-hd"><h3>${MET[m]}: ${lbl}</h3><span class="meta">k€</span></div><div class="chart" id="c-bridge"></div>
        <div class="insight">${h === 'ytd' ? 'A cierre de ' + d.monthLabel : 'El forecast'} de <b>${MET[m]}</b> es <b>${fM(b.B)} M€</b> frente a <b>${fM(b.A)} M€</b> de ${h === 'ytd' ? 'presupuesto' : 'objetivo'}: desviación de <b class="${b.gap >= 0 ? 'pos' : 'neg'}">${sign(b.gap)} k€ (${pctSigned(b.gap / b.A)})</b>.${worst.length > 1 ? ` Mayor aportación positiva: <b>${esc(best.label)}</b> (${sign(best.val)} k€). Mayor lastre: <b>${esc(worst[0].label)}</b> (${sign(worst[0].val)} k€).` : ''}</div>
        <div class="note">${m === 'ebitda' ? 'EBITDA = GP Ejecución + efecto Desocupación + Preventa + OPEX. Los costes son negativos: un efecto positivo significa menos coste del presupuestado.' : 'Cada barra es la diferencia entre la línea y su propio ' + (h === 'ytd' ? 'presupuesto YTD' : 'objetivo anual') + '.'}</div>
        <div id="cap-bridge"></div>
      </div>
      <div class="card"><div class="card-hd"><h3>Ranking de drivers</h3><span class="meta">impacto ordenado · k€</span></div><div class="chart" id="c-br-rank"></div>
        <div class="note">Ordenado por magnitud absoluta de impacto sobre la desviación neta.</div>
      </div>
    </div>
    <div class="g g-2">
      <div class="card"><div class="card-hd"><h3>Evolución mensual de la brecha vs presupuesto</h3>${legend([{ t: 'bar', c: C.pos, l: 'Superávit mes' }, { t: 'bar', c: C.neg, l: 'Déficit mes' }, { t: 'line', c: C.real, l: 'Brecha acumulada YTD' }])}</div>
        <div class="chart" id="c-br-gap"></div>
        <div class="insight" id="br-gap-ins"></div>
      </div>
      ${paceHtml}
    </div>`);

  fillBars(el);
  waterfall($('#c-bridge'), b.steps, { fA: v => fM(v) + 'M', fD: v => sign(v), name: `Puente de ${MET[m]}`, h: 270 });
  tornadoChart($('#c-br-rank'), deltas, { name: `Ranking de desviaciones de ${MET[m]}` });
  if (tot.hasTm) {
    gapCumulativeChart($('#c-br-gap'), { closed: n, real: tot.am, tgt: tot.tm, name: `Brecha acumulada ${MET[m]}` });
    const mGaps = d3.range(n).map(i => ({ m: MONTHS[i], v: (tot.am[i] || 0) - (tot.tm[i] || 0) }));
    const bestM = mGaps.slice().sort((x, y) => y.v - x.v)[0], worstM = mGaps.slice().sort((x, y) => x.v - y.v)[0];
    $('#br-gap-ins').innerHTML = `Brecha acumulada YTD: <b class="${tot.actYTD - tot.tmYTD >= 0 ? 'pos' : 'neg'}">${sign(tot.actYTD - tot.tmYTD)} k€</b>. Mejor mes frente a ppto: <b>${bestM.m}</b> (${sign(bestM.v)} k€); mes más débil: <b>${worstM.m}</b> (${sign(worstM.v)} k€).`;
  } else {
    $('#c-br-gap').innerHTML = '<div class="note" style="padding:24px 0">No hay desglose mensual de presupuesto cargado para esta métrica.</div>';
    $('#br-gap-ins').innerHTML = 'Sin serie mensual de presupuesto.';
  }
  attachFigureTable($('#cap-bridge'), {
    fig: 'FIG. 02', caption: `Desglose del puente ${MET[m]} (${lbl}).`,
    csvName: `bu-puente-${m}-${h}-${d.monthLabel}.csv`,
    headers: ['Partida', 'Tipo', 'Importe / Impacto (k€)'],
    rows: b.steps.map(st => [st.label, st.type === 'anchor' ? 'Referencia' : 'Desviación', st.type === 'anchor' ? f0(st.val) : sign(st.val)])
  });
}

/* ═══ 03 P&L Y CASCADA ═══ */
function vPyl() {
  const d = D, n = d.closed;
  const rows = [
    { n: 'Ingresos', s: d.rev }, { n: 'GP Ejecución', s: d.gp, b: 1 }, { n: '% GM ejecución', ratio: [d.gm.ytd, d.gm.tgtYtd, d.gm.pyYtd, d.gm.fc, d.gm.tgt], sub: 1 },
    { n: 'Desocupación', s: d.des, cost: 1 }, { n: 'Preventa', s: d.pre, cost: 1 }, { n: 'GP Comercial', s: d.gpCom, b: 1 }, { n: 'OPEX servicios', s: d.opex, cost: 1 },
    { n: 'EBITDA de Servicios', s: d.ebitda, b: 1, tot: 1 },
    { n: '% EBITDA s/ingresos', ratio: [d.ebitda.actYTD / d.rev.actYTD, d.rev.tmYTD ? d.ebitda.tmYTD / d.rev.tmYTD : 0, d.ebitda.pyYTD / d.rev.pyYTD, d.ebitda.forecast / d.rev.forecast, d.ebitda.tgt / d.rev.tgt], sub: 1 },
  ];
  const costCls = a => a == null ? 'neu' : a <= 1 ? 'pos' : a <= 1.07 ? 'amb' : 'neg';
  const body = rows.map(r => {
    if (r.ratio) { const [a, t, p, f, g] = r.ratio; return `<tr class="sub"><td>${r.n}</td><td>${pct(a)}</td><td>${pct(t)}</td><td class="${dPP(a, t).cls}">${dPP(a, t).val}</td><td>·</td><td>${pct(p)}</td><td class="${dPP(a, p).cls}">${dPP(a, p).val}</td><td>${pct(f)}</td><td>${pct(g)}</td><td class="${dPP(f, g).cls}">${dPP(f, g).val}</td></tr>`; }
    const s = r.s, dl = s.actYTD - s.tmYTD, ac = r.cost ? costCls(s.att) : attCls(s.att);
    const dpy = r.cost ? dRel(-s.actYTD, -s.pyYTD, { inv: true }) : dRel(s.actYTD, s.pyYTD);
    const fv = s.tgt ? s.forecast / s.tgt : null, fvc = fv == null ? 'neu' : r.cost ? costCls(fv) : attCls(fv);
    return `<tr class="${r.tot ? 'total' : ''}"><td>${r.n}</td><td>${f0(s.actYTD)}</td><td>${f0(s.tmYTD)}</td><td class="${dl >= 0 ? 'pos' : 'neg'}">${sign(dl)}</td><td><span class="status-tag ${ac}">${s.att != null ? pct0(s.att) : 'n/d'}</span></td><td>${f0(s.pyYTD)}</td><td class="${dpy.cls}">${dpy.val}</td><td>${f0(s.forecast)}</td><td>${f0(s.tgt)}</td><td><span class="status-tag ${fvc}">${fv != null ? pct0(fv) : 'n/d'}</span></td></tr>`;
  }).join('');

  const strAct = -(d.des.actYTD + d.pre.actYTD + d.opex.actYTD);
  const strTm = -(d.des.tmYTD + d.pre.tmYTD + d.opex.tmYTD);
  const strAtt = strTm ? strAct / strTm : null;
  const ebPct = d.rev.actYTD ? d.ebitda.actYTD / d.rev.actYTD : 0;
  const ebPctPy = d.rev.pyYTD ? d.ebitda.pyYTD / d.rev.pyYTD : 0;
  const kpiCell = (val, cap, delta, cls) => `<div class="kpi-cell"><span class="kpi-num num">${val}</span><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;
  const strip = `<section class="cap-strip" aria-label="Resumen P&amp;L YTD">
    ${kpiCell(`${fM(d.rev.actYTD)} M€`, 'Ingresos YTD', `${d.rev.att != null ? pct0(d.rev.att) + ' vs ppto · ' : ''}${dRel(d.rev.actYTD, d.rev.pyYTD).val} vs ${PY}`, attCls(d.rev.att))}
    ${kpiCell(`${fM(d.gp.actYTD)} M€`, `GP Ejecución (%GM ${pct(d.gm.ytd)})`, `${dPP(d.gm.ytd, d.gm.tgtYtd).val} margen vs ppto`, attCls(d.gp.att))}
    ${kpiCell(`${f0(strAct)} k€`, 'Coste estructura YTD', `${strAtt != null ? pct0(strAtt) + ' consumo ppto · ' : ''}${pct(d.rev.actYTD ? strAct / d.rev.actYTD : 0)} s/ingresos`, costCls(strAtt))}
    ${kpiCell(`${fM(d.ebitda.actYTD)} M€`, `EBITDA Servicios (${pct(ebPct)})`, `${dPP(ebPct, ebPctPy).val} margen vs ${PY}`, attCls(d.ebitda.att))}
  </section>`;

  const casMode = S.pylCas, casGetter = casMode === 'ytd' ? s => s.actYTD : casMode === 'tgt' ? s => s.tmYTD : s => s.forecast;
  const casLbl = { ytd: 'Real YTD', tgt: 'Presupuesto YTD', fc: 'Forecast FY' }[casMode];
  const steps = [{ label: 'GP Ejecución', val: casGetter(d.gp), type: 'anchor', color: C.real }];
  [['Desocupación', d.des], ['Preventa', d.pre], ['OPEX', d.opex]].forEach(([nm, s]) => {
    const v = casGetter(s);
    steps.push({ label: nm, val: v, type: 'delta', tip: tipRows(`${nm} · ${casLbl}`, [{ l: 'Impacto', v: f0(v) + ' k€' }, { l: '% sobre GP', v: casGetter(d.gp) ? pct(Math.abs(v) / casGetter(d.gp)) : 'n/d' }]) });
  });
  steps.push({ label: 'EBITDA', val: casGetter(d.ebitda), type: 'anchor', color: C.real });
  const convRate = casGetter(d.gp) ? casGetter(d.ebitda) / casGetter(d.gp) : 0;

  const structBullets = [['Desocupación', d.des], ['Preventa', d.pre], ['OPEX servicios', d.opex]].map(([nm, s]) => {
    const act = -s.actYTD, tm = -s.tmYTD, py = -s.pyYTD, ratio = tm ? act / tm : 0;
    const w = clamp(ratio / 1.3, 0, 1) * 100, pyP = tm ? clamp((py / tm) / 1.3, 0, 1) * 100 : null;
    const cls = ratio <= 1 ? 'pos' : ratio <= 1.08 ? 'warn' : 'bad';
    const dpy = dRel(act, py, { inv: true });
    return `<div class="cap-b-row">
      <div class="cap-b-hd"><span class="cap-b-name">${esc(nm)}</span><span class="cap-b-meta"><b>${f0(act)} k€</b><span class="status-tag ${costCls(s.att)}">${s.att != null ? pct0(s.att) + ' ppto' : 'n/d'}</span></span></div>
      <div class="cap-b-track"><div class="cap-b-fill ${cls}" data-w="${w.toFixed(1)}"></div>${pyP != null ? `<div class="cap-b-py" style="left:${pyP.toFixed(1)}%" title="${PY} YTD: ${f0(py)} k€"></div>` : ''}<div class="cap-b-thr" style="left:${(100 / 1.3).toFixed(1)}%" title="100% presupuesto"></div></div>
      <div class="cap-b-sub"><span>Ppto ${f0(tm)} k€ · ${pct(d.rev.actYTD ? act / d.rev.actYTD : 0)} s/ingresos</span><span class="${dpy.cls}">${dpy.val} vs ${PY} (${f0(py)} k€)</span></div>
    </div>`;
  }).join('');

  const el = setView('pyl', hd('03', 'P&L y cascada de resultados', `De GP Ejecución a EBITDA, acumulado a ${d.monthLabel}. En las partidas de coste, consumo inferior al 100% implica ahorro frente a presupuesto.`, `<button type="button" class="ed-btn" id="csv-pyl">Exportar CSV</button>`) +
    strip +
    `<div class="g g-21">
      <div class="card"><div class="card-hd"><h3>Cascada GP → EBITDA (${casLbl})</h3>${segHtml('pylCas', casMode, [['ytd', 'Real YTD'], ['tgt', 'Ppto YTD'], ['fc', 'Forecast FY']])}</div>
        <div class="chart" id="c-cas"></div>
        <div class="insight">En <b>${casLbl}</b>, la BU convierte el <b>${pct(convRate)}</b> de su GP Ejecución (<b>${f0(casGetter(d.gp))} k€</b>) en EBITDA (<b>${f0(casGetter(d.ebitda))} k€</b>).</div>
        <div id="cap-pyl"></div>
      </div>
      <div class="card"><div class="card-hd"><h3>Consumo de estructura vs presupuesto</h3><span class="meta">YTD · escala 0–130%</span></div>
        <div class="cap-bullets">${structBullets}</div>
        ${legend([{ t: 'bar', c: C.pos, l: 'En presupuesto (≤100%)' }, { t: 'line', c: C.txt, l: '100% Ppto' }, { t: 'line', c: C.tgt, l: PY + ' YTD' }])}
        <div class="insight">Los tres bloques de estructura consumen el <b>${pct(d.rev.actYTD ? strAct / d.rev.actYTD : 0)}</b> de los ingresos (${d.rev.pyYTD ? dPP(strAct / d.rev.actYTD, -(d.des.pyYTD + d.pre.pyYTD + d.opex.pyYTD) / d.rev.pyYTD, { inv: true }).val : 'n/d'} vs ${PY}).</div>
      </div>
    </div>
    <div class="g g-2">
      <div class="card"><div class="card-hd"><h3>EBITDA mensual</h3>${legend([{ t: 'bar', c: C.real, l: 'Real' }, { t: 'line', c: C.tgt, l: 'Ppto' }, { t: 'dash', c: C.py, l: PY }])}</div><div class="chart" id="c-eb"></div></div>
      <div class="card"><div class="card-hd"><h3>Evolución mensual de márgenes</h3>${legend([{ t: 'line', c: C.real, l: '%GM Ejecución' }, { t: 'line', c: C.tgt, l: '%GM Comercial' }, { t: 'line', c: C.purple, l: '%EBITDA s/ingr.' }])}</div><div class="chart" id="c-pyl-mrg"></div>
        <div class="note">Muestra la erosión mensual del margen desde ejecución hasta EBITDA tras desocupación, preventa y OPEX.</div>
      </div>
    </div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Cuenta de resultados de servicios</h3><span class="meta">k€ · ${n} meses cerrados</span></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Concepto</th><th>Real YTD</th><th>Ppto YTD</th><th>Δ ppto</th><th>Cumpl.</th><th>${PY} YTD</th><th>Δ ${PY}</th><th>Forecast FY</th><th>Objetivo FY</th><th>FC vs obj.</th></tr></thead><tbody>${body}</tbody></table></div>
    <div class="note">Δ ppto: positivo es favorable (más ingreso o menos coste). Δ ${PY} en costes muestra el crecimiento del gasto.</div></div>`);

  fillBars(el);
  waterfall($('#c-cas'), steps, { fA: v => f0(v), fD: v => sign(v), ax: axK, name: `Cascada P&L ${casLbl}`, h: 255 });
  monthlyChart($('#c-eb'), { closed: n, real: d.ebitda.am, tgt: d.ebitda.tm, py: d.ebitda.pm, kind: 'bar', fmt: f0, ax: axK, name: 'EBITDA mensual', h: 225 });
  const mRatio = arr => arr.map((v, i) => i < n && d.rev.am[i] ? v / d.rev.am[i] : null);
  lineChart($('#c-pyl-mrg'), [
    { name: '%GM Ejecución', v: mRatio(d.gp.am), c: C.real, dots: true },
    { name: '%GM Comercial', v: mRatio(d.gpCom.am), c: C.tgt, dots: true },
    { name: '%EBITDA s/ingr.', v: mRatio(d.ebitda.am), c: C.purple, dots: true },
  ], { closed: n, fmt: pct, ax: axP, name: 'Puente mensual de márgenes', h: 225 });

  attachFigureTable($('#cap-pyl'), {
    fig: 'FIG. 03', caption: `Cascada de GP a EBITDA (${casLbl}) a cierre de ${d.monthLabel}.`,
    csvName: `bu-cascada-pyl-${casMode}-${d.monthLabel}.csv`,
    headers: ['Partida', 'Importe (k€)', '% s/Ingresos'],
    rows: [
      ['Ingresos', f0(casGetter(d.rev)), '100,0%'],
      ['GP Ejecución', f0(casGetter(d.gp)), pct(casGetter(d.rev) ? casGetter(d.gp) / casGetter(d.rev) : 0)],
      ['Desocupación', f0(casGetter(d.des)), pct(casGetter(d.rev) ? casGetter(d.des) / casGetter(d.rev) : 0)],
      ['Preventa', f0(casGetter(d.pre)), pct(casGetter(d.rev) ? casGetter(d.pre) / casGetter(d.rev) : 0)],
      ['OPEX servicios', f0(casGetter(d.opex)), pct(casGetter(d.rev) ? casGetter(d.opex) / casGetter(d.rev) : 0)],
      ['EBITDA Servicios', f0(casGetter(d.ebitda)), pct(casGetter(d.rev) ? casGetter(d.ebitda) / casGetter(d.rev) : 0)],
    ]
  });
  $('#csv-pyl').addEventListener('click', () => {
    const hdr = ['Concepto', 'Real YTD', 'Ppto YTD', 'Delta ppto', 'Cumplimiento', `${PY} YTD`, `Delta ${PY}`, 'Forecast FY', 'Objetivo FY', 'FC vs obj'];
    const csvRows = rows.map(r => r.ratio
      ? [r.n, pct(r.ratio[0]), pct(r.ratio[1]), dPP(r.ratio[0], r.ratio[1]).val, '', pct(r.ratio[2]), dPP(r.ratio[0], r.ratio[2]).val, pct(r.ratio[3]), pct(r.ratio[4]), dPP(r.ratio[3], r.ratio[4]).val]
      : [r.n, f0(r.s.actYTD), f0(r.s.tmYTD), sign(r.s.actYTD - r.s.tmYTD), r.s.att != null ? pct0(r.s.att) : 'n/d', f0(r.s.pyYTD), (r.cost ? dRel(-r.s.actYTD, -r.s.pyYTD, { inv: true }) : dRel(r.s.actYTD, r.s.pyYTD)).val, f0(r.s.forecast), f0(r.s.tgt), r.s.tgt ? pct0(r.s.forecast / r.s.tgt) : 'n/d']
    );
    exportCSV(`bu-pyl-${d.monthLabel}.csv`, hdr, csvRows);
  });
}

/* ═══ 04 LÍNEAS DE NEGOCIO ═══ */
function lineEntity() { return S.line === 'tot' ? { n: 'Total BU', rev: D.rev, gp: D.gp } : D.lines.find(l => l.k === S.line) || { n: 'Total BU', rev: D.rev, gp: D.gp }; }
function vLineas() {
  const d = D, n = d.closed, m = S.lineM, ent = lineEntity(), s = ent[m], mn = m === 'rev' ? 'Ingresos' : 'Gross Profit';
  const chips = `<div class="seg-group noprint" role="group" aria-label="Línea">${[['tot', 'Total BU']].concat(d.lines.map(l => [l.k, l.n])).map(([k, nme]) => `<button type="button" class="seg-btn" data-act="line" data-val="${k}" aria-pressed="${S.line === k}">${esc(nme)}</button>`).join('')}</div>`;
  const tile = (l, v, sub, cls) => `<div class="tile"><div class="tl">${l}</div><div class="tv ${cls || ''}">${v}</div><div class="ts">${sub}</div></div>`;
  const gmE = ent.rev.actYTD ? ent.gp.actYTD / ent.rev.actYTD : 0, gmP = ent.rev.pyYTD ? ent.gp.pyYTD / ent.rev.pyYTD : 0, gmT = ent.rev.tmYTD ? ent.gp.tmYTD / ent.rev.tmYTD : 0;
  const tiles = `<div class="tiles">${tile('Real YTD', f0(s.actYTD) + ' k€', `${dRel(s.actYTD, s.pyYTD).val} vs ${PY}`, '')}${tile('Presupuesto YTD', f0(s.tmYTD) + ' k€', s.att != null ? `<span class="status-tag ${attCls(s.att)}">${pct0(s.att)} cumplimiento</span>` : 'sin presupuesto')}${tile('Forecast cierre', f0(s.forecast) + ' k€', s.tgt ? `${pct0(s.forecast / s.tgt)} del objetivo (${f0(s.tgt)})` : 'sin objetivo', s.tgt && s.forecast >= s.tgt ? 'pos' : 'amb')}${tile('%GM YTD', pct(gmE), `${dPP(gmE, gmT).val} vs ppto · ${dPP(gmE, gmP).val} vs ${PY}`)}</div>`;
  const rowsSrc = d.lines.map(l => ({ k: l.k, n: l.n, s: l[m] })).concat([{ k: 'tot', n: 'Total BU', s: d[m], tot: 1 }]);
  const totAct = d[m].actYTD;
  const recs = rowsSrc.map(r => ({ ...r, actYTD: r.s.actYTD, mix: totAct ? r.s.actYTD / totAct : 0, tmYTD: r.s.tmYTD, att: r.s.att == null ? -1 : r.s.att, pyYTD: r.s.pyYTD, dpy: r.s.pyYTD ? (r.s.actYTD - r.s.pyYTD) / Math.abs(r.s.pyYTD) : 0, forecast: r.s.forecast, tgt: r.s.tgt, fvo: r.s.tgt ? r.s.forecast / r.s.tgt : 0 }));
  const lines = recs.filter(r => !r.tot).sort((a, b) => S.sort.k === 'n' ? S.sort.dir * a.n.localeCompare(b.n) : S.sort.dir * (a[S.sort.k] - b[S.sort.k]));
  const cols = [['n', 'Línea'], ['actYTD', 'Real YTD'], ['mix', 'Mix'], ['tmYTD', 'Ppto YTD'], ['att', 'Cumpl.'], ['pyYTD', PY + ' YTD'], ['dpy', 'Δ ' + PY], ['forecast', 'Forecast FY'], ['tgt', 'Objetivo FY'], ['fvo', 'FC vs obj.']];
  const th = cols.map(([k, l]) => `<th scope="col" aria-sort="${S.sort.k === k ? (S.sort.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-act="sort" data-k="${k}">${l}</button></th>`).join('');
  const tr = r => {
    const dpy = dRel(r.actYTD, r.pyYTD);
    return `<tr class="click ${r.tot ? 'total' : ''} ${S.line === r.k ? 'sel' : ''}" data-act="line" data-val="${r.k}" tabindex="0"><td>${esc(r.n)}</td><td>${f0(r.actYTD)}</td><td>${(r.mix * 100).toFixed(0)}%${r.tot ? '' : `<span class="mixbar" style="width:${Math.max(0, r.mix * 48)}px"></span>`}</td><td>${r.tmYTD ? f0(r.tmYTD) : 'n/d'}</td><td>${r.att >= 0 ? `<span class="status-tag ${attCls(r.att)}">${pct0(r.att)}</span>` : 'n/d'}</td><td>${f0(r.pyYTD)}</td><td class="${dpy.cls}">${dpy.val}</td><td>${f0(r.forecast)}</td><td>${r.tgt ? f0(r.tgt) : 'n/d'}</td><td>${r.tgt ? `<span class="status-tag ${attCls(r.fvo)}">${pct0(r.fvo)}</span>` : 'n/d'}</td></tr>`;
  };
  const table = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${th}</tr></thead><tbody>${lines.map(tr).join('')}${tr(recs.find(r => r.tot))}</tbody></table></div>`;
  const heatRow = (nm, ss, k) => {
    const cells = d3.range(12).map(i => {
      if (i >= n) return '<td class="h na">·</td>';
      const t = ss.tm[i], a = ss.am[i]; if (!t) return '<td class="h na">n/d</td>';
      const at = a / t, cls = at >= 1.1 ? 'top' : at >= TH.ok ? 'ok' : at >= TH.warn ? 'warn' : 'bad';
      return `<td class="h ${cls}" data-tip="${esc(tipRows(nm + ' · ' + MONTHS[i], [{ l: 'Real', v: f0(a) + ' k€' }, { l: 'Ppto', v: f0(t) + ' k€' }, { l: 'Cumplimiento', v: pct0(at), cls: attCls(at) }]))}">${pct0(at)}</td>`;
    }).join('');
    return `<tr data-line-row="${k}"><td>${esc(nm)}</td>${cells}<td class="h ${ss.att == null ? 'na' : ss.att >= TH.ok ? 'ok' : ss.att >= TH.warn ? 'warn' : 'bad'}"><b>${ss.att != null ? pct0(ss.att) : 'n/d'}</b></td></tr>`;
  };
  const heat = `<div class="tbl-wrap"><table class="tbl heat"><thead><tr><th scope="col">Línea</th>${MONTHS.map((x, i) => `<th scope="col" style="${i === n - 1 ? 'color:var(--ink);font-weight:700' : ''}">${x}</th>`).join('')}<th scope="col">YTD</th></tr></thead><tbody>${d.lines.map(l => heatRow(l.n, l[m], l.k)).join('')}${heatRow('Total BU', d[m], 'tot')}</tbody></table></div>`;
  const spot = d.lines.map(l => {
    const ss = l[m], a = ss.last, t = ss.lastTm, at = t > 0 ? a / t : null, prev = ss.am.slice(0, n - 1).filter(v => v), avg = prev.length ? prev.reduce((x, y) => x + y, 0) / prev.length : 0, trv = avg > 0 ? a / avg - 1 : null;
    return `<div class="tile"><div class="tl">${esc(l.n)}</div><div class="tv">${f0(a)} k€</div><div class="ts">${at != null ? `<span class="status-tag ${attCls(at)}">${pct0(at)} ppto</span>` : 'sin ppto'} ${trv != null ? `<span class="${trv >= -.1 ? 'pos' : 'neg'}">${trv >= 0 ? '▲' : '▼'} ${Math.abs(trv * 100).toFixed(0)}% vs media</span>` : ''}</div><div class="ts">Ppto ${f0(t)} · ${PY} ${f0(ss.lastPy)}</div></div>`;
  }).join('');

  const portItems = d.lines.map(l => ({
    name: l.n, short: l.s, rev: l.rev.actYTD, gp: l.gp.actYTD,
    mix: d.rev.actYTD ? l.rev.actYTD / d.rev.actYTD : 0,
    growth: l.rev.pyYTD ? l.rev.actYTD / l.rev.pyYTD - 1 : 0,
    gm: l.rev.actYTD ? l.gp.actYTD / l.rev.actYTD : 0,
    pyGm: l.rev.pyYTD ? l.gp.pyYTD / l.rev.pyYTD : 0,
    att: l.rev.att
  }));
  const buGrowth = d.rev.pyYTD ? d.rev.actYTD / d.rev.pyYTD - 1 : 0;

  setView('lineas', hd('04', 'Líneas de negocio', 'Selecciona una línea o haz clic en una fila de la tabla para ver su detalle mensual.', segHtml('lineM', m, [['rev', 'Ingresos'], ['gp', 'Gross Profit']])) +
    `<div class="card"><div class="card-hd"><h3>${esc(ent.n)} · ${mn}</h3>${chips}</div>${tiles}
      <div class="g g-2" style="margin-top:16px"><div><div class="micro-upper" style="margin-bottom:6px">${mn} mensual (k€)</div><div class="chart" id="c-l1"></div></div><div><div class="micro-upper" style="margin-bottom:6px">% Gross Margin mensual</div><div class="chart" id="c-l2"></div></div></div>
      ${legend([{ t: 'bar', c: C.real, l: 'Real' }, { t: 'line', c: C.tgt, l: 'Presupuesto' }, { t: 'dash', c: C.py, l: PY }])}</div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>${mn} por línea</h3><div class="ctrls"><span class="meta">k€ · clic en cabecera para ordenar</span><button type="button" class="ed-btn" id="csv-lines">Exportar CSV</button></div></div>${table}</div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Mapa de cumplimiento mensual · ${mn}</h3><span class="meta">real ÷ presupuesto de cada mes</span></div>${heat}
      <div class="legend"><span class="li"><i class="sw bar" style="--c:var(--violet)"></i>≥ 110%</span><span class="li"><i class="sw bar" style="--c:var(--pos-tint)"></i>≥ ${pct0(TH.ok)}</span><span class="li"><i class="sw bar" style="--c:var(--amb-tint)"></i>${pct0(TH.warn)} a ${pct0(TH.ok)}</span><span class="li"><i class="sw bar" style="--c:var(--neg-tint)"></i>&lt; ${pct0(TH.warn)}</span></div></div>
    <div class="g g-2">
      <div class="card"><div class="card-hd"><h3>Matriz de portfolio: Crecimiento vs %GM</h3><span class="meta">tamaño = ingresos · color = cumpl. ppto</span></div><div class="chart" id="c-l-mat"></div>
        ${legend([{ t: 'bar', c: C.pos, l: '≥98% ppto' }, { t: 'bar', c: C.amb, l: '93–98%' }, { t: 'bar', c: C.neg, l: '<93%' }])}
      </div>
      <div class="card"><div class="card-hd"><h3>Origen del ingreso</h3>${legend([{ t: 'bar', c: C.real, l: 'Propio' }, { t: 'bar', c: C.blue, l: 'Otras BU' }, { t: 'bar', c: C.purple, l: 'RSO' }])}</div><div class="chart" id="c-orig"></div>
        <div class="insight">YTD: <b>${fM(d.revOwn.actYTD)} M€</b> propios${d.gpOrigin && d.gpOrigin.ok && d.revOwn.actYTD ? ` (%GM <b>${pct(d.gmOwn.ytd)}</b>)` : ''} y <b>${fM(d.revExt.actYTD)} M€</b> subcontratados BU/RSO${d.gpOrigin && d.gpOrigin.ok && d.revExt.actYTD ? ` (%GM <b>${pct(d.gmExt.ytd)}</b>)` : ''}.</div>
        <div id="cap-orig"></div>
      </div>
    </div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Último mes cerrado: ${d.monthLabel}</h3><span class="meta">${mn} vs objetivo mensual</span></div><div class="spot">${spot}</div></div>`);

  const gmArr = (a, b) => a.map((v, i) => b[i] ? v / b[i] : 0);
  monthlyChart($('#c-l1'), { closed: n, real: s.am, tgt: s.tm, py: s.pm, kind: 'bar', fmt: f0, ax: axK, name: `${ent.n} ${mn}` });
  monthlyChart($('#c-l2'), { closed: n, real: gmArr(ent.gp.am, ent.rev.am), tgt: gmArr(ent.gp.tm, ent.rev.tm), py: gmArr(ent.gp.pm, ent.rev.pm), kind: 'line', fmt: pct, ax: axP, name: `${ent.n} margen` });
  portfolioMatrixChart($('#c-l-mat'), portItems, { buGrowth, buGm: d.gm.ytd, name: 'Matriz crecimiento vs margen' });
  stackedMonthly($('#c-orig'), [{ name: 'Propio', v: d.revOwn.am, c: C.real }, { name: 'Otras BU', v: d.revBU.am, c: C.blue }, { name: 'RSO', v: d.revROS.am, c: C.purple }], { closed: n, name: 'Origen del ingreso' });
  attachFigureTable($('#cap-orig'), {
    fig: 'FIG. 04', caption: `Origen mensual del ingreso (Propio, Otras BU, RSO) a ${d.monthLabel}.`,
    csvName: `bu-origen-ingreso-${d.monthLabel}.csv`,
    headers: ['Mes', 'Propio (k€)', 'Otras BU (k€)', 'RSO (k€)', 'Total (k€)'],
    rows: d3.range(n).map(i => [MONTHS[i], f0(d.revOwn.am[i]), f0(d.revBU.am[i]), f0(d.revROS.am[i]), f0(d.rev.am[i])])
  });
  $('#csv-lines').addEventListener('click', () => {
    const hdr = ['Línea', 'Real YTD', 'Mix', 'Ppto YTD', 'Cumplimiento', `${PY} YTD`, `Delta ${PY}`, 'Forecast FY', 'Objetivo FY', 'FC vs obj'];
    const allR = lines.concat([recs.find(r => r.tot)]);
    exportCSV(`bu-lineas-${m}-${d.monthLabel}.csv`, hdr, allR.map(r => [r.n, f0(r.actYTD), (r.mix * 100).toFixed(1) + '%', r.tmYTD ? f0(r.tmYTD) : 'n/d', r.att >= 0 ? pct0(r.att) : 'n/d', f0(r.pyYTD), dRel(r.actYTD, r.pyYTD).val, f0(r.forecast), r.tgt ? f0(r.tgt) : 'n/d', r.tgt ? pct0(r.fvo) : 'n/d']));
  });
}

/* ═══ 05 CALIDAD DEL CRECIMIENTO ═══ */
function decomp(revA, revP, fteA, fteP, wdA, wdP) {
  const dRev = revA - revP, r0 = fteP * wdP ? revP / (fteP * wdP) : 0;
  const vol = (fteA - fteP) * wdP * r0, cal = fteA * (wdA - wdP) * r0;
  return { dRev, vol, cal, prod: dRev - vol - cal, r0, r1: fteA * wdA ? revA / (fteA * wdA) : 0 };
}
function vCalidad() {
  const d = D, n = d.closed, rev = d.rev, hd_ = d.heads, wdA = d.nwd.actYTD, wdP = d.nwd.pyYTD;
  const t = decomp(rev.actYTD, rev.pyYTD, hd_.avgYTD, hd_.avgPyYTD, wdA, wdP);
  const pc = x => t.dRev ? (x / t.dRev * 100).toFixed(0) + '% del Δ' : 'n/d';
  const kpiCell = (val, cap, delta, cls) => `<div class="kpi-cell"><span class="kpi-num num">${val}</span><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;
  const gmDiff = dPP(d.gm.ytd, d.gm.pyYtd);
  const strip = `<section class="cap-strip" aria-label="Resumen calidad del crecimiento">
    ${kpiCell(`${sign(t.dRev)} k€`, `Δ Ingresos YTD vs ${PY}`, `${dRel(rev.actYTD, rev.pyYTD).val} (${fM(rev.actYTD)} vs ${fM(rev.pyYTD)} M€)`, t.dRev >= 0 ? 'pos' : 'neg')}
    ${kpiCell(`${sign(t.vol)} k€`, 'Motor volumen (personas)', `${pc(t.vol)} · ${sign(hd_.avgYTD - hd_.avgPyYTD)} FTE medios`, t.vol >= 0 ? 'pos' : 'neg')}
    ${kpiCell(`${sign(t.prod)} k€`, 'Motor productividad (tarifa/mix)', `${pc(t.prod)} · ${(t.r1 * 1000).toFixed(0)} €/FTE-día`, t.prod >= 0 ? 'pos' : 'neg')}
    ${kpiCell(gmDiff.val, 'Δ %GM Ejecución YTD', `${pct(d.gm.ytd)} vs ${pct(d.gm.pyYtd)} en ${PY}`, gmDiff.cls)}
  </section>`;

  const kpis = [
    kpiCard({ lbl: `Δ Ingresos YTD`, icon: ICON.eur, val: `${sign(t.dRev)}<span class="u">k€</span>`, rows: [{ lbl: 'Real', val: fM(rev.actYTD) + 'M' }, { lbl: PY, val: fM(rev.pyYTD) + 'M' }, { lbl: 'Crecimiento', ...dRel(rev.actYTD, rev.pyYTD) }] }),
    kpiCard({ lbl: 'Efecto volumen', icon: ICON.pp, val: `${sign(t.vol)}<span class="u">k€</span>`, rows: [{ lbl: 'Δ heads (medio)', val: sign(hd_.avgYTD - hd_.avgPyYTD) + ' FTE' }, { lbl: 'Peso', val: pc(t.vol), cls: 'neu' }] }),
    kpiCard({ lbl: 'Efecto calendario', icon: ICON.cal, val: `${sign(t.cal)}<span class="u">k€</span>`, rows: [{ lbl: 'Δ días lab. netos', val: sign(wdA - wdP) + ' d' }, { lbl: 'Peso', val: pc(t.cal), cls: 'neu' }] }),
    kpiCard({ lbl: 'Efecto productividad', icon: ICON.gp, val: `${sign(t.prod)}<span class="u">k€</span>`, rows: [{ lbl: 'Ingreso / FTE-día', val: (t.r1 * 1000).toFixed(0) + ' €' }, { lbl: PY, val: (t.r0 * 1000).toFixed(0) + ' €', cls: 'neu' }, { lbl: 'Peso', val: pc(t.prod), cls: t.prod >= 0 ? 'pos' : 'neg' }] }),
    kpiCard({ lbl: 'Ingreso / FTE (YTD)', icon: ICON.pc, val: `${f0(hd_.avgYTD ? rev.actYTD / hd_.avgYTD : 0)}<span class="u">k€</span>`, rows: [{ lbl: 'vs ' + PY, ...dRel(hd_.avgYTD ? rev.actYTD / hd_.avgYTD : 0, hd_.avgPyYTD ? rev.pyYTD / hd_.avgPyYTD : 0) }, { lbl: 'Utilización', val: pct(d.util.actYTD), cls: 'neu' }] }),
  ].join('');
  const steps = [{ label: PY + ' YTD', val: rev.pyYTD, type: 'anchor', color: C.py }, { label: 'Volumen', val: t.vol, type: 'delta' }, { label: 'Calendario', val: t.cal, type: 'delta' }, { label: 'Productividad', val: t.prod, type: 'delta' }, { label: FY + ' YTD', val: rev.actYTD, type: 'anchor', color: C.real }];
  const L = k => d.lines.find(l => l.k === k);
  const grp = [{ n: 'Delivery', rev: [L('del').rev, L('rec').rev], h: L('del').head }, { n: 'Managed Services', rev: [L('ms').rev], h: L('ms').head }, { n: 'Resourcing', rev: [L('res').rev], h: L('res').head }];
  const gdata = grp.map(g => { const a = g.rev.reduce((s, x) => s + x.actYTD, 0), p = g.rev.reduce((s, x) => s + x.pyYTD, 0); const q = decomp(a, p, g.h.avgYTD, g.h.avgPyYTD, wdA, wdP); return { label: g.n, net: q.dRev, vals: [{ k: 'Volumen', v: q.vol, c: C.blue }, { k: 'Calendario', v: q.cal, c: C.amb }, { k: 'Productividad', v: q.prod, c: C.purple }] }; });

  const qualItems = d.lines.map(l => ({
    name: l.n, short: l.s, rev: l.rev.actYTD,
    rg: l.rev.pyYTD ? l.rev.actYTD / l.rev.pyYTD - 1 : 0,
    gg: l.gp.pyYTD ? l.gp.actYTD / l.gp.pyYTD - 1 : 0,
    gm: l.rev.actYTD ? l.gp.actYTD / l.rev.actYTD : 0,
    pyGm: l.rev.pyYTD ? l.gp.pyYTD / l.rev.pyYTD : 0,
  }));

  const fteMap = { del: L('del').head, rec: L('del').head, ms: L('ms').head, res: L('res').head };
  const mrows = d.lines.map(l => {
    const rg = l.rev.pyYTD ? l.rev.actYTD / l.rev.pyYTD - 1 : 0, gg = l.gp.pyYTD ? l.gp.actYTD / l.gp.pyYTD - 1 : 0;
    const gm = l.rev.actYTD ? l.gp.actYTD / l.rev.actYTD : 0, gp_ = l.rev.pyYTD ? l.gp.pyYTD / l.rev.pyYTD : 0, q = dPP(gm, gp_);
    const fh = fteMap[l.k], rFte = fh && fh.avgYTD ? l.rev.actYTD / fh.avgYTD : null, rFteP = fh && fh.avgPyYTD ? l.rev.pyYTD / fh.avgPyYTD : null;
    const gFte = fh && fh.avgYTD ? l.gp.actYTD / fh.avgYTD : null;
    const diag = rg >= 0 && gg >= rg ? '<span class="status-tag pos">Expansión margen</span>' : rg >= 0 ? '<span class="status-tag amb">Dilución margen</span>' : '<span class="status-tag neg">Contracción</span>';
    return `<tr><td>${esc(l.n)}</td><td class="${rg >= 0 ? 'pos' : 'neg'}">${pctSigned(rg)}</td><td class="${gg >= 0 ? 'pos' : 'neg'}">${pctSigned(gg)}</td><td>${pct(gm)}</td><td>${pct(gp_)}</td><td class="${q.cls}">${q.val}</td><td>${rFte != null ? f0(rFte) + ' k€' : 'n/d'}</td><td class="${rFte != null ? dRel(rFte, rFteP).cls : 'neu'}">${rFte != null ? dRel(rFte, rFteP).val : 'n/d'}</td><td>${gFte != null ? f0(gFte) + ' k€' : 'n/d'}</td><td>${diag}</td></tr>`;
  }).join('');

  const prodDayAm = d.rev.am.map((r, i) => i < n && d.heads.am[i] && d.nwd.am[i] ? (r * 1000) / (d.heads.am[i] * d.nwd.am[i]) : null);
  const prodDayPm = d.rev.pm.map((r, i) => d.heads.pm[i] && d.nwd.pm[i] ? (r * 1000) / (d.heads.pm[i] * d.nwd.pm[i]) : null);

  const vp = t.dRev ? t.vol / t.dRev * 100 : 0, cp = t.dRev ? t.cal / t.dRev * 100 : 0, pp = t.dRev ? t.prod / t.dRev * 100 : 0;
  setView('calidad', hd('05', 'Calidad del crecimiento', 'Ingresos = personas × días laborables × ingreso por persona y día. Separamos cuánto crecimiento viene de contratar, del calendario y de vender mejor.', `<button type="button" class="ed-btn" id="csv-cal">Exportar CSV</button>`) +
    strip +
    `<div class="g-kpi">${kpis}</div>
    <div class="g g-2"><div class="card"><div class="card-hd"><h3>Descomposición del crecimiento de ingresos</h3><span class="meta">vs ${PY} YTD · k€</span></div><div class="chart" id="c-gw"></div>
      <div class="insight">De los <b>${sign(t.dRev)} k€</b> de crecimiento, <b>${vp.toFixed(0)}%</b> viene de <b>más personas</b>, <b>${cp.toFixed(0)}%</b> del <b>calendario</b> y <b>${pp.toFixed(0)}%</b> de <b>mayor productividad</b> por persona y día.</div>
      <div id="cap-cal"></div></div>
    <div class="card"><div class="card-hd"><h3>Motor de crecimiento por negocio</h3>${legend([{ t: 'bar', c: C.blue, l: 'Volumen' }, { t: 'bar', c: C.amb, l: 'Calendario' }, { t: 'bar', c: C.purple, l: 'Productividad' }])}</div><div class="chart" id="c-gl"></div><div class="note">El rombo marca el Δ de ingresos total del negocio. Delivery incluye Rec Delivery, que comparte plantilla.</div></div></div>
    <div class="g g-2">
      <div class="card"><div class="card-hd"><h3>Expansión vs compresión de margen</h3><span class="meta">diagonal: Δ GP = Δ Ingresos</span></div><div class="chart" id="c-cal-mat"></div>
        ${legend([{ t: 'bar', c: C.pos, l: 'Expande %GM (sobre diagonal)' }, { t: 'bar', c: C.neg, l: 'Comprime %GM (bajo diagonal)' }])}
      </div>
      <div class="card"><div class="card-hd"><h3>Productividad mensual por FTE-día (€)</h3>${legend([{ t: 'line', c: C.real, l: 'Real ' + FY }, { t: 'dash', c: C.py, l: PY }])}</div><div class="chart" id="c-cal-prod"></div>
        <div class="note">Ingreso diario por persona = ingresos mensuales ÷ (headcount × días laborables netos).</div>
      </div>
    </div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>¿Crecemos con rentabilidad?</h3><span class="meta">YTD vs ${PY} · productividad por FTE medio</span></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Línea</th><th>Δ Ingresos</th><th>Δ GP</th><th>%GM ${FY}</th><th>%GM ${PY}</th><th>Δ margen</th><th>Ingr./FTE</th><th>Δ Ingr./FTE</th><th>GP/FTE</th><th>Diagnóstico</th></tr></thead><tbody>${mrows}</tbody></table></div>
    <div class="note">Si el GP crece menos que los ingresos, el margen se comprime: el crecimiento viene con peor mix, más subcontratación o tarifas más bajas.</div></div>`);
  waterfall($('#c-gw'), steps, { fA: v => fM(v) + 'M', fD: v => sign(v), ax: axM, name: 'Descomposición del crecimiento', h: 250 });
  divergingGroups($('#c-gl'), gdata, { name: 'Motor de crecimiento por negocio', h: 250 });
  growthQualityMatrixChart($('#c-cal-mat'), qualItems, { name: 'Expansión vs compresión de margen' });
  lineChart($('#c-cal-prod'), [
    { name: FY, v: prodDayAm, c: C.real, dots: true },
    { name: PY, v: prodDayPm, c: C.py, dash: '4 3', w: 1.7 }
  ], { closed: n, fmt: v => f0(v) + ' €/d', ax: v => Math.round(v) + '€', name: 'Productividad mensual por FTE-día' });

  attachFigureTable($('#cap-cal'), {
    fig: 'FIG. 05', caption: `Descomposición Volumen / Calendario / Productividad YTD vs ${PY}.`,
    csvName: `bu-calidad-crecimiento-${d.monthLabel}.csv`,
    headers: ['Componente', 'Importe (k€)', 'Peso sobre Δ'],
    rows: [[`${PY} YTD`, f0(rev.pyYTD), 'Base'], ['Volumen', sign(t.vol), vp.toFixed(1) + '%'], ['Calendario', sign(t.cal), cp.toFixed(1) + '%'], ['Productividad', sign(t.prod), pp.toFixed(1) + '%'], [`${FY} YTD`, f0(rev.actYTD), 'Total']]
  });
  $('#csv-cal').addEventListener('click', () => {
    const hdr = ['Línea', 'Delta Ingresos', 'Delta GP', `%GM ${FY}`, `%GM ${PY}`, 'Delta margen', 'Ingr/FTE (k€)', 'Delta Ingr/FTE', 'GP/FTE (k€)'];
    const rws = d.lines.map(l => {
      const rg = l.rev.pyYTD ? l.rev.actYTD / l.rev.pyYTD - 1 : 0, gg = l.gp.pyYTD ? l.gp.actYTD / l.gp.pyYTD - 1 : 0;
      const gm = l.rev.actYTD ? l.gp.actYTD / l.rev.actYTD : 0, gp_ = l.rev.pyYTD ? l.gp.pyYTD / l.rev.pyYTD : 0;
      const fh = fteMap[l.k], rFte = fh && fh.avgYTD ? l.rev.actYTD / fh.avgYTD : 0, rFteP = fh && fh.avgPyYTD ? l.rev.pyYTD / fh.avgPyYTD : 0;
      const gFte = fh && fh.avgYTD ? l.gp.actYTD / fh.avgYTD : 0;
      return [l.n, pctSigned(rg), pctSigned(gg), pct(gm), pct(gp_), dPP(gm, gp_).val, f0(rFte), dRel(rFte, rFteP).val, f0(gFte)];
    });
    exportCSV(`bu-calidad-${d.monthLabel}.csv`, hdr, rws);
  });
}

/* ═══ 06 CAPACIDAD Y PERSONAS ═══ */
function vCapacidad() {
  const d = D, n = d.closed;
  const idle = Math.max(0, d.availH.actYTD - d.chgH.actYTD);
  const idleP = Math.max(0, d.availH.pyYTD - d.chgH.pyYTD);
  const idlePct = d.availH.actYTD ? idle / d.availH.actYTD : 0;
  const rate = d.blH.actYTD ? d.revOwn.actYTD * 1000 / d.blH.actYTD : 0;
  const ratePy = d.blH.pyYTD ? d.revOwn.pyYTD * 1000 / d.blH.pyYTD : 0;
  const rateAm = d.blH.am.map((h, i) => h ? d.revOwn.am[i] * 1000 / h : 0);
  const idleV = idle * rate / 1000;
  const desCost = -d.des.actYTD, desTm = -d.des.tmYTD, desPy = -d.des.pyYTD;
  const desCls = d.des.att == null ? 'neu' : d.des.att <= 1 ? 'pos' : d.des.att <= 1.07 ? 'amb' : 'neg';
  const kpiCell = (val, cap, delta, cls, trend) => `<div class="kpi-cell"><div class="kpi-num-row"><span class="kpi-num num">${val}</span>${trend || ''}</div><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;

  const strip = `<section class="cap-strip" aria-label="Resumen ejecutivo de capacidad">
    ${kpiCell(`${f0(d.heads.actYTD)} FTE`, `Headcount (${d.monthLabel})`, `${dRel(d.heads.actYTD, d.heads.pyYTD, { neutral: true }).val} vs ${PY} · ${f0(d.contr.actYTD)} contractors`, 'neu', trendRel(d.heads.actYTD, d.heads.pyYTD, { lbl: PY, neutral: true, title: 'Headcount' }))}
    ${kpiCell(pct(d.util.actYTD), 'Utilización YTD ponderada', `${dPP(d.util.actYTD, d.util.pyYTD).val} vs ${PY} · ${f0(d.chgH.actYTD / 1000)}k h facturadas`, dPP(d.util.actYTD, d.util.pyYTD).cls, trendPP(d.util.actYTD, d.util.pyYTD, { lbl: PY + ' YTD', title: 'Utilización YTD' }))}
    ${kpiCell(`${f0(idle)} h`, 'Horas sin facturar YTD', `${pct(idlePct)} de disponibles · valor teórico ${fM(idleV)} M€`, idlePct > 0.14 ? 'amb' : 'neu', trendRel(idle, idleP, { lbl: PY + ' YTD', inv: true, title: 'Horas sin facturar' }))}
    ${kpiCell(`${f0(desCost)} k€`, 'Coste desocupación P&L', d.des.att != null ? `${pct0(d.des.att)} del ppto (${f0(desTm)} k€)` : `${dRel(desCost, desPy, { inv: true }).val} vs ${PY}`, desCls, trendRel(desCost, desPy, { lbl: PY + ' YTD', inv: true, title: 'Coste desocupación' }))}
  </section>`;

  const kpis = [
    kpiCard({ lbl: `Headcount (${d.monthLabel})`, icon: ICON.pp, val: `${f0(d.heads.actYTD)}<span class="u">FTE</span>`, trend: trendRel(d.heads.actYTD, d.heads.pyYTD, { lbl: PY, neutral: true, title: 'Headcount' }), spark: sparkline(d.heads.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dRel(d.heads.actYTD, d.heads.pyYTD, { neutral: true }) }, { lbl: 'Media YTD', val: f1(d.heads.avgYTD) + ' FTE', cls: 'neu' }] }),
    kpiCard({ lbl: `Contractors (${d.monthLabel})`, icon: ICON.pp, val: `${f0(d.contr.actYTD)}<span class="u">FTE</span>`, trend: trendRel(d.contr.actYTD, d.contr.pyYTD, { lbl: PY, neutral: true, title: 'Contractors' }), spark: sparkline(d.contr.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dRel(d.contr.actYTD, d.contr.pyYTD, { neutral: true }) }, { lbl: PY, val: f0(d.contr.pyYTD) + ' FTE', cls: 'neu' }] }),
    kpiCard({ lbl: 'Utilización', icon: ICON.u, val: pct(d.util.actYTD), trend: trendPP(d.util.actYTD, d.util.pyYTD, { lbl: PY + ' YTD', title: 'Utilización' }), spark: sparkline(d.util.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dPP(d.util.actYTD, d.util.pyYTD) }, { lbl: PY, val: pct(d.util.pyYTD), cls: 'neu' }] }),
    kpiCard({ lbl: '% Subcontratación', icon: ICON.pc, val: pct(d.sub.actYTD), trend: trendPP(d.sub.actYTD, d.sub.pyYTD, { lbl: PY + ' YTD', inv: true, title: '% Subcontratación' }), spark: sparkline(d.sub.am, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dPP(d.sub.actYTD, d.sub.pyYTD, { inv: true }) }, { lbl: PY, val: pct(d.sub.pyYTD), cls: 'neu' }] }),
    kpiCard({ lbl: 'Tarifa media €/h', icon: ICON.eur, val: `${f1(rate)}<span class="u">€/h</span>`, trend: trendRel(rate, ratePy, { lbl: PY + ' YTD', title: 'Tarifa media' }), spark: sparkline(rateAm, n, 'line'), rows: [{ lbl: 'vs ' + PY, ...dRel(rate, ratePy) }, { lbl: PY, val: f1(ratePy) + ' €/h', cls: 'neu' }] }),
    kpiCard({ lbl: 'Días laborables netos', icon: ICON.cal, val: `${f1(d.nwd.actYTD)}<span class="u">d</span>`, trend: trendRel(d.nwd.actYTD, d.nwd.pyYTD, { lbl: PY + ' YTD', neutral: true, title: 'Días laborables netos' }), spark: sparkline(d.nwd.am, n, 'line'), rows: [{ lbl: PY, val: f1(d.nwd.pyYTD) + ' d', cls: 'neu' }, { lbl: 'Diferencia', val: sign(d.nwd.actYTD - d.nwd.pyYTD) + ' d', cls: 'neu' }] }),
  ].join('');

  const withH = d.lines.filter(l => l.head);
  const recLine = d.lines.find(l => l.k === 'rec');
  const bulletList = withH.map(l => ({
    name: l.n, head: l.head.actYTD, util: l.util.actYTD, py: l.util.pyYTD,
    thr: UTIL_MAX[l.k] || 0.92, sub: l.sub.actYTD,
    idle: l.availH ? Math.max(0, l.availH.actYTD * (1 - l.util.actYTD)) : 0
  })).concat([{
    name: 'Total BU', head: d.heads.actYTD, util: d.util.actYTD, py: d.util.pyYTD,
    thr: 0.92, sub: d.sub.actYTD, idle
  }]);
  const scaleMax = 1.1;
  const bulletsHtml = bulletList.map(b => {
    const w = clamp(b.util / scaleMax, 0, 1) * 100;
    const thrP = clamp(b.thr / scaleMax, 0, 1) * 100;
    const pyP = clamp(b.py / scaleMax, 0, 1) * 100;
    const over = b.util > b.thr, near = b.util >= b.thr - 0.05;
    const cls = over ? 'bad' : near ? 'warn' : 'ok';
    const stTag = over ? `<span class="status-tag neg">Sobrecarga +${((b.util - b.thr) * 100).toFixed(1)} pp</span>` : near ? `<span class="status-tag amb">Ajustado</span>` : `<span class="status-tag pos">Con margen</span>`;
    const du = dPP(b.util, b.py);
    return `<div class="cap-b-row">
      <div class="cap-b-hd"><span class="cap-b-name">${esc(b.name)}</span><span class="cap-b-meta"><b>${pct(b.util)}</b>${stTag}</span></div>
      <div class="cap-b-track" role="img" aria-label="${esc(b.name)}: utilización ${pct(b.util)}, umbral ${pct0(b.thr)}, ${PY} ${pct(b.py)}">
        <div class="cap-b-fill ${cls}" data-w="${w.toFixed(1)}"></div>
        <div class="cap-b-py" style="left:${pyP.toFixed(1)}%" title="${PY}: ${pct(b.py)}"></div>
        <div class="cap-b-thr" style="left:${thrP.toFixed(1)}%" title="Umbral: ${pct0(b.thr)}"></div>
      </div>
      <div class="cap-b-sub"><span>${f0(b.head)} FTE · ${f0(b.idle)} h sin facturar</span><span class="${du.cls}">${du.val} vs ${PY} · Umbral ${pct0(b.thr)}</span></div>
    </div>`;
  }).join('');

  const overLines = bulletList.slice(0, -1).filter(b => b.util > b.thr);
  const slackLine = bulletList.slice(0, -1).slice().sort((a, b) => a.util - b.util)[0];
  const bulletIns = overLines.length
    ? `<b>${overLines.map(x => esc(x.name)).join(' y ')}</b> superan su umbral operativo (${overLines.map(x => pct(x.util) + ' vs ' + pct0(x.thr)).join(', ')}), con riesgo de cuello de botella.${slackLine && slackLine.util <= slackLine.thr ? ` <b>${esc(slackLine.name)}</b> conserva holgura (${pct(slackLine.util)}, ${f0(slackLine.idle)} h disponibles).` : ''}`
    : `Todas las líneas operan dentro de sus umbrales de saturación. Media BU en <b>${pct(d.util.actYTD)}</b> (${dPP(d.util.actYTD, d.util.pyYTD).val} vs ${PY}).`;

  const idleM = d.availH.am.slice(0, n).map((av, i) => ({ m: MONTHS[i], idle: Math.max(0, av - (d.chgH.am[i] || 0)), u: d.util.am[i] || 0 }));
  const peakIdle = idleM.slice().sort((a, b) => b.idle - a.idle)[0];
  const balIns = `De las <b>${f0(d.availH.actYTD)} h</b> disponibles YTD se han facturado <b>${f0(d.chgH.actYTD)} h</b> (${pct(d.util.actYTD)}).${peakIdle ? ` El mayor volumen sin facturar se dio en <b>${peakIdle.m}</b> (${f0(peakIdle.idle)} h, utilización ${pct(peakIdle.u)}).` : ''} Valor teórico de la capacidad ociosa: <b>${fM(idleV)} M€</b> a tarifa media (${f1(rate)} €/h).`;

  const trs = withH.map(l => {
    const lIdle = l.availH ? Math.max(0, l.availH.actYTD * (1 - l.util.actYTD)) : 0;
    const lAvail = l.availH ? l.availH.actYTD : 0;
    const revSum = l.k === 'del' && recLine ? l.rev.actYTD + recLine.rev.actYTD : l.rev.actYTD;
    const revFte = l.head.avgYTD ? revSum / l.head.avgYTD : 0;
    const maxU = UTIL_MAX[l.k], over = maxU && l.util.actYTD > maxU, near = maxU && l.util.actYTD >= maxU - 0.05;
    const st = over ? `<span class="status-tag neg">Sobrecarga</span>` : near ? `<span class="status-tag amb">Ajustado</span>` : `<span class="status-tag pos">Óptimo</span>`;
    const du = dPP(l.util.actYTD, l.util.pyYTD), ds = dPP(l.sub.actYTD, l.sub.pyYTD, { inv: true }), dr = dRel(l.rate.actYTD, l.rate.pyYTD);
    return `<tr><td>${esc(l.n)}</td><td>${f0(l.head.actYTD)}</td><td class="${dRel(l.head.actYTD, l.head.pyYTD, { neutral: 1 }).cls}">${sign(l.head.actYTD - l.head.pyYTD)}</td><td>${f0(lAvail)}</td><td>${f0(lIdle)}</td><td class="${over ? 'neg' : ''}">${pct(l.util.actYTD)}</td><td class="${du.cls}">${du.val}</td><td>${st}</td><td>${pct(l.sub.actYTD)}</td><td class="${ds.cls}">${ds.val}</td><td>${f1(l.rate.actYTD)}</td><td class="${dr.cls}">${dr.val}</td><td>${f0(revFte)} k€</td></tr>`;
  }).join('');
  const du = dPP(d.util.actYTD, d.util.pyYTD), ds = dPP(d.sub.actYTD, d.sub.pyYTD, { inv: true }), drBu = dRel(rate, ratePy);
  const revFteBu = d.heads.avgYTD ? d.rev.actYTD / d.heads.avgYTD : 0;
  const total = `<tr class="total"><td>Total BU</td><td>${f0(d.heads.actYTD)}</td><td>${sign(d.heads.actYTD - d.heads.pyYTD)}</td><td>${f0(d.availH.actYTD)}</td><td>${f0(idle)}</td><td>${pct(d.util.actYTD)}</td><td class="${du.cls}">${du.val}</td><td><span class="status-tag ${d.util.actYTD > 0.93 ? 'amb' : 'pos'}">${d.util.actYTD > 0.93 ? 'Ajustado' : 'Normal'}</span></td><td>${pct(d.sub.actYTD)}</td><td class="${ds.cls}">${ds.val}</td><td>${f1(rate)}</td><td class="${drBu.cls}">${drBu.val}</td><td>${f0(revFteBu)} k€</td></tr>`;

  const el = setView('capacidad', hd('06', 'Capacidad y personas', `Balance de horas, presión sobre umbrales de saturación, tarifa efectiva y estructura de equipo a ${d.monthLabel}.`) +
    strip +
    `<div class="g-kpi">${kpis}</div>
    <div class="g g-21">
      <div class="card">
        <div class="card-hd"><h3>Balance mensual de horas: facturadas vs sin facturar</h3>${legend([{ t: 'bar', c: C.real, l: 'Facturadas' }, { t: 'bar', c: C.tgt, l: 'Sin facturar' }, { t: 'dash', c: C.py, l: PY + ' disponibles' }])}</div>
        <div class="chart" id="c-cap-bal"></div>
        <div class="insight">${balIns}</div>
        <div id="cap-bal-fig"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Presión operativa y umbral de saturación</h3><span class="meta">YTD · escala 0–110%</span></div>
        <div class="cap-bullets">${bulletsHtml}</div>
        ${legend([{ t: 'bar', c: C.real, l: 'Utilización ' + FY }, { t: 'line', c: C.txt, l: 'Umbral máx.' }, { t: 'line', c: C.tgt, l: PY + ' YTD' }])}
        <div class="insight">${bulletIns}</div>
      </div>
    </div>
    <div class="g g-2">
      <div class="card">
        <div class="card-hd"><h3>Matriz Utilización vs Tarifa (€/h)</h3><span class="meta">trayectoria ${PY} → ${FY} · tamaño = FTE</span></div>
        <div class="chart" id="c-cap-mat"></div>
        ${legend([{ t: 'bar', c: C.real, l: 'Delivery' }, { t: 'bar', c: C.tgt, l: 'Managed Services' }, { t: 'bar', c: C.purple, l: 'Resourcing' }, { t: 'dash', c: C.py, l: 'Círculo hueco: ' + PY }])}
        <div class="insight" id="cap-mat-ins"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Evolución de plantilla</h3>${segHtml('capTeam', S.capTeam, [['lines', 'Por negocio'], ['comp', 'Heads vs Contractors'], ['total', 'Total vs ' + PY]])}</div>
        <div class="chart" id="c-cap-team"></div>
        <div id="lg-cap-team"></div>
        <div class="note" id="cap-team-note"></div>
      </div>
    </div>
    <div class="g g-2">
      <div class="card">
        <div class="card-hd"><h3>% Subcontratación por negocio</h3><span class="meta">ponderado por horas facturadas</span></div>
        <div class="chart" id="c-cap-sub"></div>
        ${legend([{ t: 'line', c: C.real, l: 'Delivery' }, { t: 'line', c: C.tgt, l: 'MS' }, { t: 'line', c: C.purple, l: 'Resourcing' }, { t: 'dash', c: C.py, l: 'Total BU' }])}
        <div class="note">Subcontratación total YTD: <b>${pct(d.sub.actYTD)}</b> (${dPP(d.sub.actYTD, d.sub.pyYTD, { inv: true }).val} vs ${PY}). Un repunte comprime el %GM propio.</div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Coste mensual de desocupación (k€)</h3>${legend([{ t: 'bar', c: C.real, l: 'Real' }, { t: 'line', c: C.tgt, l: 'Presupuesto' }, { t: 'dash', c: C.py, l: PY }])}</div>
        <div class="chart" id="c-cap-des"></div>
        <div class="insight">Desocupación acumulada en P&amp;L: <b>${f0(desCost)} k€</b>${d.des.att != null ? ` frente a <b>${f0(desTm)} k€</b> presupuestados (<b class="${desCls}">${pct0(d.des.att)}</b>)` : ''} (${dRel(desCost, desPy, { inv: true }).val} vs ${PY}).</div>
      </div>
    </div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Detalle de capacidad por negocio</h3><div class="ctrls"><span class="meta">YTD · tarifa €/h ponderada · ingreso / FTE medio</span><button type="button" class="ed-btn" id="csv-cap">Exportar CSV</button></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Negocio</th><th>Heads</th><th>Δ ${PY}</th><th>Horas disp.</th><th>Horas ociosas</th><th>Util.</th><th>Δ util.</th><th>Estado</th><th>Subc.</th><th>Δ subc.</th><th>Tarifa €/h</th><th>Δ tarifa</th><th>Ingr. / FTE</th></tr></thead><tbody>${trs}${total}</tbody></table></div>
      <div class="note">Tarifa BU (${f1(rate)} €/h) = ingresos propios ÷ horas facturadas propias. Delivery incluye Rec Delivery en Ingreso / FTE medio al compartir plantilla.</div>
    </div>`);

  fillBars(el);

  capacityBalanceChart($('#c-cap-bal'), {
    closed: n, avail: d.availH.am, chg: d.chgH.am, pyAvail: d.availH.pm,
    util: d.util.am, pyUtil: d.util.pm, rate, name: 'Balance mensual de horas'
  });
  attachFigureTable($('#cap-bal-fig'), {
    fig: 'FIG. 06', caption: `Balance mensual de horas disponibles, facturadas y ociosas a ${d.monthLabel}.`,
    csvName: `bu-horas-capacidad-${d.monthLabel}.csv`,
    headers: ['Mes', 'Disponibles (h)', 'Facturadas (h)', 'Sin facturar (h)', 'Utilización', `${PY} disp. (h)`],
    rows: d3.range(n).map(i => {
      const av = d.availH.am[i] || 0, ch = d.chgH.am[i] || 0, idl = Math.max(0, av - ch);
      return [MONTHS[i], f0(av), f0(ch), f0(idl), pct(d.util.am[i] || 0), f0(d.availH.pm[i] || 0)];
    })
  });

  const matItems = withH.map(l => ({
    name: l.n, short: l.s, util: l.util.actYTD, pyUtil: l.util.pyYTD,
    rate: l.rate.actYTD, pyRate: l.rate.pyYTD, head: l.head.actYTD,
    sub: l.sub.actYTD, maxUtil: UTIL_MAX[l.k]
  }));
  utilRateMatrixChart($('#c-cap-mat'), matItems, { buUtil: d.util.actYTD, buRate: rate, name: 'Matriz utilización vs tarifa' });
  const topRate = matItems.slice().sort((a, b) => b.rate - a.rate)[0];
  const bestRateGr = matItems.slice().sort((a, b) => ((b.pyRate ? b.rate / b.pyRate : 0) - (a.pyRate ? a.rate / a.pyRate : 0)))[0];
  $('#cap-mat-ins').innerHTML = `<b>${esc(topRate.name)}</b> lidera en tarifa efectiva (<b>${f1(topRate.rate)} €/h</b>, utilización ${pct(topRate.util)}).${bestRateGr ? ` Mayor evolución de tarifa vs ${PY}: <b>${esc(bestRateGr.name)}</b> (${dRel(bestRateGr.rate, bestRateGr.pyRate).val}).` : ''}`;

  const cut = a => a.map((v, i) => i < n ? v : null), pyv = a => a.map(v => v || null);
  const lineCols = [C.real, C.tgt, C.purple];
  if (S.capTeam === 'lines') {
    stackedMonthly($('#c-cap-team'), withH.map((l, idx) => ({ name: l.s, v: l.head.am, c: lineCols[idx % 3] })), {
      closed: n, ax: v => Math.round(v), unit: ' FTE', refLine: d.heads.pm, refName: PY + ' total', name: 'Plantilla por negocio'
    });
    $('#lg-cap-team').innerHTML = legend(withH.map((l, idx) => ({ t: 'bar', c: lineCols[idx % 3], l: l.s })).concat([{ t: 'dash', c: C.py, l: PY + ' total' }]));
    $('#cap-team-note').textContent = 'Distribución mensual de plantilla por línea de negocio frente a la referencia total de ' + PY + '.';
  } else if (S.capTeam === 'comp') {
    lineChart($('#c-cap-team'), [
      { name: 'Headcount', v: cut(d.heads.am), c: C.real, dots: true },
      { name: 'Contractors', v: cut(d.contr.am), c: C.tgt, dots: true },
      { name: PY + ' Heads', v: pyv(d.heads.pm), c: C.py, dash: '4 3', w: 1.6 }
    ], { closed: n, fmt: v => f0(v) + ' FTE', ax: v => Math.round(v), name: 'Headcount vs Contractors' });
    $('#lg-cap-team').innerHTML = legend([{ t: 'line', c: C.real, l: 'Headcount' }, { t: 'line', c: C.tgt, l: 'Contractors' }, { t: 'dash', c: C.py, l: PY + ' Heads' }]);
    $('#cap-team-note').textContent = `A cierre de ${d.monthLabel}: ${f0(d.heads.actYTD)} FTE internos/plantilla y ${f0(d.contr.actYTD)} FTE contractors.`;
  } else {
    lineChart($('#c-cap-team'), [
      { name: 'Real ' + FY, v: cut(d.heads.am), c: C.real, dots: true },
      { name: PY, v: pyv(d.heads.pm), c: C.py, dash: '4 3', w: 1.8 }
    ], { closed: n, fmt: v => f0(v) + ' FTE', ax: v => Math.round(v), name: 'Plantilla total mensual' });
    $('#lg-cap-team').innerHTML = legend([{ t: 'line', c: C.real, l: 'Real ' + FY }, { t: 'dash', c: C.py, l: PY }]);
    $('#cap-team-note').textContent = `Crecimiento neto de plantilla: ${sign(d.heads.actYTD - d.heads.pyYTD)} FTE (${dRel(d.heads.actYTD, d.heads.pyYTD, { neutral: true }).val}) frente a ${PY}.`;
  }

  lineChart($('#c-cap-sub'), withH.map((l, idx) => ({ name: l.s, v: cut(l.sub.am), c: lineCols[idx % 3], dots: true })).concat([
    { name: 'Total BU', v: cut(d.sub.am), c: C.py, dash: '4 3', w: 1.7 }
  ]), { closed: n, fmt: pct, ax: axP, name: 'Subcontratación mensual por negocio' });

  monthlyChart($('#c-cap-des'), {
    closed: n, real: d.des.am.map(v => -v), tgt: d.des.tm.map(v => -v), py: d.des.pm.map(v => -v),
    kind: 'bar', inv: true, fmt: v => f0(v) + ' k€', ax: axK, name: 'Coste mensual de desocupación'
  });

  $('#csv-cap').addEventListener('click', () => {
    const hdr = ['Negocio', 'Heads', `Delta ${PY}`, 'Horas disp.', 'Horas ociosas', 'Utilización', 'Delta util', 'Subcontratación', 'Delta subc', 'Tarifa €/h', 'Delta tarifa', 'Ingreso/FTE (k€)'];
    const rws = withH.map(l => {
      const lAvail = l.availH ? l.availH.actYTD : 0, lIdle = l.availH ? Math.max(0, lAvail * (1 - l.util.actYTD)) : 0;
      const revSum = l.k === 'del' && recLine ? l.rev.actYTD + recLine.rev.actYTD : l.rev.actYTD;
      const revFte = l.head.avgYTD ? revSum / l.head.avgYTD : 0;
      return [l.n, f0(l.head.actYTD), sign(l.head.actYTD - l.head.pyYTD), f0(lAvail), f0(lIdle), pct(l.util.actYTD), dPP(l.util.actYTD, l.util.pyYTD).val, pct(l.sub.actYTD), dPP(l.sub.actYTD, l.sub.pyYTD, { inv: true }).val, f1(l.rate.actYTD), dRel(l.rate.actYTD, l.rate.pyYTD).val, f0(revFte)];
    });
    rws.push(['Total BU', f0(d.heads.actYTD), sign(d.heads.actYTD - d.heads.pyYTD), f0(d.availH.actYTD), f0(idle), pct(d.util.actYTD), du.val, pct(d.sub.actYTD), ds.val, f1(rate), drBu.val, f0(revFteBu)]);
    exportCSV(`bu-capacidad-${d.monthLabel}.csv`, hdr, rws);
  });
}

/* ═══ 07 ESCENARIOS ═══ */
function simInit() {
  const d = D, n = d.closed, rest = sumFrom(d.rev.pm, n);
  S.sim = { g: d.rev.ratio - 1, gm: d.gm.ytd, cost: 0, rest, restN: 12 - n };
}
function simCalc() {
  const d = D, n = d.closed, s = S.sim, rem = 12 - n;
  const revRest = s.rest * (1 + s.g), rev = d.rev.actYTD + revRest;
  const gpRest = revRest * s.gm, gp = d.gp.actYTD + gpRest;
  const structYtd = d.ebitda.actYTD - d.gp.actYTD, structRest = (n ? structYtd / n : 0) * rem * (1 + s.cost);
  const eb = d.ebitda.actYTD + gpRest + structRest;
  return { rev, gp, eb, revRest, gpRest, structRest, structYtd };
}
function simApplyPreset(p) {
  const d = D, n = d.closed, s = S.sim;
  if (!s) return;
  if (p === 'rr') { s.g = clamp(d.rev.ratio - 1, -.2, .6); s.gm = clamp(d.gm.ytd, .2, .45); s.cost = 0; }
  else if (p === 'bud') {
    const budRevRest = d.rev.tmRest || s.rest, budGpRest = d.gp.tmRest || budRevRest * d.gm.tgt;
    s.g = clamp(s.rest ? budRevRest / s.rest - 1 : 0, -.2, .6);
    s.gm = clamp(budRevRest ? budGpRest / budRevRest : d.gm.tgt, .2, .45);
    const structYtd = d.ebitda.actYTD - d.gp.actYTD, structBudRest = (d.ebitda.tmRest - d.gp.tmRest), base = (n ? structYtd / n : 0) * (12 - n);
    s.cost = clamp(base && d.ebitda.hasTm ? structBudRest / base - 1 : 0, -.3, .5);
  } else if (p === 'tgt') {
    simRequired('rev'); simRequired('gp'); simRequired('eb');
  } else if (p === 'stress') {
    s.g = clamp((d.rev.ratio - 1) - 0.1, -.2, .6);
    s.gm = clamp(d.gm.ytd - 0.015, .2, .45);
    s.cost = 0.08;
  }
}
function vEscenarios() {
  const d = D, n = d.closed, rem = 12 - n;
  if (!S.sim || S.sim.restN !== rem) simInit();
  if (rem === 0) { setView('escenarios', hd('07', 'Escenarios', 'El año está cerrado: no hay meses por simular.')); return; }
  setView('escenarios', hd('07', 'Escenarios de cierre de año', `Simula los ${rem} meses restantes y compara en directo tu trayectoria frente al run-rate, el presupuesto restante y el objetivo anual.`) +
    `<section class="cap-strip" id="sim-strip" aria-label="Resumen de cierre simulado"></section>
    <div class="sim"><div class="card"><div class="card-hd"><h3>Hipótesis para ${MONTHS.slice(n).join(' · ')}</h3><button class="ed-btn" type="button" data-act="simreset">Restablecer</button></div>
      <div class="micro-upper" style="margin-bottom:6px">Escenarios predefinidos</div>
      <div class="sim-presets">
        <button type="button" class="ed-btn" data-act="simpreset" data-val="rr">Run-rate YTD</button>
        <button type="button" class="ed-btn" data-act="simpreset" data-val="bud">Ppto restante</button>
        <button type="button" class="ed-btn" data-act="simpreset" data-val="tgt">Objetivo exacto</button>
        <button type="button" class="ed-btn" data-act="simpreset" data-val="stress">Estrés (−10 pp)</button>
      </div>
      <div class="ctl"><label for="s-g">Ingresos vs ${PY} mismos meses <b id="o-g"></b></label><input type="range" id="s-g" data-sim="g" min="-0.2" max="0.6" step="0.005"><div class="hint"><span>Ritmo YTD: <span id="h-g0"></span></span><button class="linkbtn" type="button" data-act="simreq" data-w="rev">Lo necesario para el objetivo de ingresos</button></div></div>
      <div class="ctl"><label for="s-gm">%GM de ejecución <b id="o-gm"></b></label><input type="range" id="s-gm" data-sim="gm" min="0.2" max="0.45" step="0.0025"><div class="hint"><span>YTD ${pct(d.gm.ytd)} · ppto anual ${pct(d.gm.tgt)}</span><button class="linkbtn" type="button" data-act="simreq" data-w="gp">Lo necesario para el objetivo de GP</button></div></div>
      <div class="ctl"><label for="s-c">Costes de estructura vs media YTD <b id="o-c"></b></label><input type="range" id="s-c" data-sim="cost" min="-0.3" max="0.5" step="0.01"><div class="hint"><span>Desocupación + preventa + OPEX: <span id="h-c0"></span> k€/mes</span><button class="linkbtn" type="button" data-act="simreq" data-w="eb">Lo necesario para el objetivo de EBITDA</button></div></div>
      <div class="note">Los ingresos restantes se calculan sobre los de ${PY} en los mismos meses, manteniendo la estacionalidad real del cierre.</div></div>
    <div class="card"><div class="card-hd"><h3>Trayectoria anual comparada</h3>${segHtml('simM', S.simM, [['rev', 'Ingresos'], ['gp', 'GP'], ['eb', 'EBITDA']])}</div>
      <div class="chart" id="c-sim"></div>
      ${legend([{ t: 'line', c: C.real, l: 'Real YTD' }, { t: 'dash', c: C.purple, l: 'Tu escenario' }, { t: 'dash', c: C.dim, l: 'Run-rate' }, { t: 'dash', c: C.amb, l: 'YTD + Ppto rest.' }, { t: 'dash', c: C.tgt, l: 'Objetivo FY' }])}
      <div class="res" id="sim-res" style="margin-top:16px"></div>
      <div class="tbl-wrap" style="margin-top:16px"><table class="tbl"><thead><tr><th>Cierre ${FY} (k€)</th><th>Objetivo</th><th>Run-rate</th><th>YTD + ppto rest.</th><th>Escenario</th></tr></thead><tbody id="sim-tbl"></tbody></table></div>
      <div class="insight" id="sim-ins"></div></div></div>`);
  simUpdate(true);
}
function simUpdate(setInputs) {
  const d = D, n = d.closed, rem = 12 - n, s = S.sim, r = simCalc();
  if (setInputs) { $('#s-g').value = s.g; $('#s-gm').value = s.gm; $('#s-c').value = s.cost; }
  $('#o-g').textContent = pctSigned(s.g); $('#o-gm').textContent = pct(s.gm); $('#o-c').textContent = (s.cost >= 0 ? '+' : '') + (s.cost * 100).toFixed(0) + '%';
  $('#h-g0').textContent = pctSigned(d.rev.ratio - 1); $('#h-c0').textContent = f0(-(r.structYtd / n));

  const kpiCell = (val, cap, delta, cls) => `<div class="kpi-cell"><span class="kpi-num num">${val}</span><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;
  const gmSim = r.rev ? r.gp / r.rev : 0, ebSimPct = r.rev ? r.eb / r.rev : 0;
  $('#sim-strip').innerHTML =
    kpiCell(`${fM(r.rev)} M€`, 'Ingresos cierre simulado', `${pct0(d.rev.tgt ? r.rev / d.rev.tgt : 0)} del objetivo (${sign(r.rev - d.rev.tgt)} k€)`, attCls(d.rev.tgt ? r.rev / d.rev.tgt : null)) +
    kpiCell(`${fM(r.gp)} M€`, `GP cierre (%GM ${pct(gmSim)})`, `${pct0(d.gp.tgt ? r.gp / d.gp.tgt : 0)} del objetivo (${sign(r.gp - d.gp.tgt)} k€)`, attCls(d.gp.tgt ? r.gp / d.gp.tgt : null)) +
    kpiCell(`${fM(r.eb)} M€`, `EBITDA cierre (${pct(ebSimPct)})`, `${pct0(d.ebitda.tgt ? r.eb / d.ebitda.tgt : 0)} del objetivo (${sign(r.eb - d.ebitda.tgt)} k€)`, attCls(d.ebitda.tgt ? r.eb / d.ebitda.tgt : null)) +
    kpiCell(`${sign(r.eb - d.ebitda.forecast)} k€`, 'Escenario vs Run-rate EBITDA', `Estructura resto FY: ${f0(-r.structRest)} k€`, r.eb >= d.ebitda.forecast ? 'pos' : 'neg');

  const items = [['Ingresos', r.rev, d.rev], ['GP Ejecución', r.gp, d.gp], ['EBITDA', r.eb, d.ebitda]];
  $('#sim-res').innerHTML = items.map(([nm, v, ser]) => {
    const a = v / ser.tgt, gap = v - ser.tgt;
    return `<div class="res-row"><div class="rn">${nm}</div><div><div class="rv">${fM(v)} M€ <span class="status-tag ${a >= 1 ? 'pos' : a >= TH.warn ? 'amb' : 'neg'}">${pct0(a)}</span></div><div class="rs ${gap >= 0 ? 'pos' : 'neg'}">${sign(gap)} k€ vs objetivo (${fM(ser.tgt)} M€)</div></div></div>`;
  }).join('');
  $('#sim-tbl').innerHTML = items.map(([nm, v, ser]) => `<tr><td>${nm}</td><td>${f0(ser.tgt)}</td><td>${f0(ser.forecast)}</td><td>${ser.fcBud != null ? f0(ser.fcBud) : 'n/d'}</td><td><b>${f0(v)}</b></td></tr>`).join('');
  const gOK = r.rev >= d.rev.tgt, eOK = r.eb >= d.ebitda.tgt;
  $('#sim-ins').innerHTML = `Con estas hipótesis la BU cierra con <b>${fM(r.rev)} M€</b> de ingresos (${gOK ? 'cumple' : 'no llega a'} el objetivo) y <b>${fM(r.eb)} M€</b> de EBITDA (${eOK ? 'cumple' : 'no llega a'} el objetivo, <b class="${r.eb >= d.ebitda.tgt ? 'pos' : 'neg'}">${sign(r.eb - d.ebitda.tgt)} k€</b>).`;

  const serMap = { rev: d.rev, gp: d.gp, eb: d.ebitda }, mSer = serMap[S.simM] || d.rev;
  const realArr = [], simArr = [], rrArr = [], budArr = mSer.hasTm ? [] : null, pyArr = [];
  let accR = 0, accSim = 0, accRr = 0, accBud = 0, accPy = 0;
  for (let i = 0; i < 12; i++) {
    accPy += mSer.pm[i] || 0; pyArr.push(accPy);
    if (i < n) {
      accR += mSer.am[i] || 0; accSim = accR; accRr = accR; accBud = accR;
      realArr.push(accR);
      simArr.push(i === n - 1 ? accR : null);
      rrArr.push(i === n - 1 ? accR : null);
      if (budArr) budArr.push(i === n - 1 ? accR : null);
    } else {
      realArr.push(null);
      const revM = (d.rev.pm[i] || 0) * (1 + s.g), gpM = revM * s.gm;
      const structM = (n ? r.structYtd / n : 0) * (1 + s.cost);
      const stepSim = S.simM === 'rev' ? revM : S.simM === 'gp' ? gpM : gpM + structM;
      accSim += stepSim; simArr.push(accSim);
      accRr += (mSer.pm[i] || 0) * mSer.ratio; rrArr.push(accRr);
      if (budArr) { accBud += mSer.tm[i] || 0; budArr.push(accBud); }
    }
  }
  const prevAnim = ANIM;
  if (!setInputs) ANIM = false;
  scenarioChart($('#c-sim'), { closed: n, real: realArr, sim: simArr, rr: rrArr, bud: budArr, py: pyArr, tgt: mSer.tgt, name: `Proyección de ${S.simM}` });
  ANIM = prevAnim;
}
function simRequired(w) {
  const d = D, s = S.sim;
  if (w === 'rev') s.g = clamp((d.rev.tgt - d.rev.actYTD) / s.rest - 1, -.2, .6);
  else if (w === 'gp') { const revRest = s.rest * (1 + s.g); s.gm = clamp((d.gp.tgt - d.gp.actYTD) / revRest, .2, .45); }
  else { const r = simCalc(), need = d.ebitda.tgt - d.ebitda.actYTD - r.gpRest, base = (r.structYtd / d.closed) * (12 - d.closed); s.cost = clamp(base ? need / base - 1 : 0, -.3, .5); }
}

/* ═══ 08 DATOS Y CALIDAD ═══ */
function vDatos() {
  const d = D, n = d.closed, checks = runChecks(d);
  const chk = checks.map(c => `<div class="chk ${c.lvl}"><span class="ic" aria-hidden="true">${c.lvl === 'ok' ? '✓' : '!'}</span><span>${esc(c.msg)}</span></div>`).join('');
  const okCount = checks.filter(c => c.lvl === 'ok').length, bad = checks.length - okCount;
  const MAP = [
    ['Ingresos total', ROW.rev, d.rev], ['Ingresos propios', ROW.revOwn, d.revOwn], ['Ingresos otras BU', ROW.revBU, d.revBU], ['Ingresos RSO', ROW.revROS, d.revROS],
    ...d.lines.map((l, i) => ['Ingresos ' + l.n, LINES[i].rev, l.rev]),
    ['GP Ejecución', ROW.gp, d.gp], ['GP propios', d.gpOrigin.own, d.gpOwn], ['GP otras BU', d.gpOrigin.bu, d.gpBU], ['GP RSO', d.gpOrigin.ros, d.gpROS],
    ...d.lines.map((l, i) => ['GP ' + l.n, LINES[i].gp, l.gp]),
    ['GP Desocupación', ROW.gpDes, null], ['Preventa', ROW.pre, d.pre], ['GP Comercial', ROW.gpCom, d.gpCom], ['OPEX servicios', ROW.opex, d.opex], ['EBITDA', ROW.ebitda, d.ebitda],
    ['% GM total (ppto)', ROW.gmTot, null], ['Heads total', ROW.heads, d.heads], ['Contractors', ROW.contr, d.contr], ['Horas disponibles', ROW.availH, d.availH], ['Horas facturadas', ROW.chgH, d.chgH], ['Horas facturadas por negocio', ROW.blH, d.blH],
    ['Utilización', ROW.util, d.util], ['% Subcontratación', ROW.sub, d.sub], ['Días laborables netos', ROW.nwd, d.nwd]
  ];
  const withTgt = MAP.filter(x => x[2] && x[2].tgt).length;
  const kpiCell = (val, cap, delta, cls) => `<div class="kpi-cell"><span class="kpi-num num">${val}</span><span class="kpi-cap">${cap}</span><span class="kpi-delta ${cls || 'neu'}">${delta}</span></div>`;
  const strip = `<section class="cap-strip" aria-label="Salud del modelo Excel">
    ${kpiCell(`${d.closedMax}/12`, 'Meses con datos reales', `${MONTHS[0]} a ${MONTHS[d.closedMax - 1]} · código ${esc(d.periodCode || 'n/d')}`, 'neu')}
    ${kpiCell(`${okCount}/${checks.length}`, 'Comprobaciones superadas', bad ? `${bad} aviso${bad > 1 ? 's' : ''} a revisar` : 'Integridad contable verificada', bad ? 'amb' : 'pos')}
    ${kpiCell(`${withTgt}/${MAP.filter(x => x[2]).length}`, 'Series con objetivo FY', 'Columna Total FY27 TARGETS', 'neu')}
    ${kpiCell(`${MAP.length}`, 'Filas mapeadas', 'Pestaña ANALYTICS', 'neu')}
  </section>`;

  const sLines = k => d.lines.reduce((s, l) => s + l[k].actYTD, 0);
  const recons = [
    ['Suma líneas Ingresos vs Total BU', sLines('rev'), d.rev.actYTD],
    ['Origen GP (Propio + BU/RSO) vs GP Ejec.', d.gpOwn.actYTD + d.gpExt.actYTD, d.gp.actYTD],
    ['Suma líneas GP vs GP Ejecución', sLines('gp'), d.gp.actYTD],
    ['Cascada YTD (GP+Estructura) vs EBITDA', d.gp.actYTD + d.des.actYTD + d.pre.actYTD + d.opex.actYTD, d.ebitda.actYTD],
  ].map(([nm, calc, ref]) => {
    const diff = calc - ref, ratio = ref ? Math.abs(calc / ref) : 1, w = clamp(ratio / 1.1, 0, 1) * 100;
    const ok = Math.abs(diff) <= Math.max(0.005 * Math.abs(ref), 0.5);
    return `<div class="cap-b-row">
      <div class="cap-b-hd"><span class="cap-b-name">${esc(nm)}</span><span class="cap-b-meta"><b>${f0(calc)} vs ${f0(ref)} k€</b><span class="status-tag ${ok ? 'pos' : 'amb'}">${ok ? 'Cuadra' : sign(diff) + ' k€'}</span></span></div>
      <div class="cap-b-track"><div class="cap-b-fill ${ok ? 'pos' : 'warn'}" data-w="${w.toFixed(1)}"></div><div class="cap-b-thr" style="left:${(100 / 1.1).toFixed(1)}%" title="100% coincidencia"></div></div>
    </div>`;
  }).join('');

  const covDots = (s) => !s ? '<span class="mono-meta">derivada</span>' :
    `<span class="cov-dots" title="Real · ${PY} · Presupuesto">${d3.range(12).map(i => `<i class="cov-dot ${i < n && Math.abs(s.am[i]) > 1e-6 ? 'on' : ''}"></i>`).join('')}</span>`;

  const mrows = MAP.map(([nm, r, s]) => `<tr><td>${esc(nm)}</td><td>${r}</td><td style="text-align:left;font-family:var(--font-sans);color:var(--ink-2)">${esc(rowLabel(r)) || '<i>vacía</i>'}</td><td>${covDots(s)}</td><td>${s ? (s.type === 'ratio' ? pct(s.actYTD) : f0(s.actYTD)) : 'n/d'}</td><td>${s ? (s.pyYTD ? (s.type === 'ratio' ? pct(s.pyYTD) : f0(s.pyYTD)) : '0') : 'n/d'}</td><td>${s && s.tgt ? f0(s.tgt) : 'n/d'}</td></tr>`).join('');
  const m = S.datosM, s = metSeries(m);
  const cell = (v, f = f0) => `<td>${v == null ? '·' : f(v)}</td>`;
  const mt = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${MET[m]} (k€)</th>${MONTHS.map(x => `<th>${x}</th>`).join('')}<th>YTD</th><th>FY</th></tr></thead><tbody>
    <tr><td>Real ${FY}</td>${s.am.map((v, i) => cell(i < n ? v : null)).join('')}<td><b>${f0(s.actYTD)}</b></td><td>${f0(s.forecast)} FC</td></tr>
    <tr><td>Presupuesto</td>${s.tm.map(v => cell(v || null)).join('')}<td>${f0(s.tmYTD)}</td><td>${f0(s.tgt)}</td></tr>
    <tr><td>Δ vs ppto</td>${s.am.map((v, i) => i < n && s.tm[i] ? `<td class="${v - s.tm[i] >= 0 ? 'pos' : 'neg'}">${sign(v - s.tm[i])}</td>` : '<td>·</td>').join('')}<td class="${s.actYTD - s.tmYTD >= 0 ? 'pos' : 'neg'}">${sign(s.actYTD - s.tmYTD)}</td><td></td></tr>
    <tr><td>${PY}</td>${s.pm.map(v => cell(v)).join('')}<td>${f0(s.pyYTD)}</td><td>${f0(s.pyTot)}</td></tr></tbody></table></div>`;
  const f = S.file || {};
  const el = setView('datos', hd('08', 'Datos y calidad', 'Auditoría automática de la pestaña ANALYTICS, reconciliación de totales y cobertura mensual de cada fila leída.') +
    strip +
    `<div class="g g-2"><div class="card"><div class="card-hd"><h3>Comprobaciones automáticas</h3><span class="status-tag ${bad ? 'amb' : 'pos'}">${bad ? bad + ' avisos' : 'Todo cuadra'}</span></div>${chk}</div>
    <div class="card"><div class="card-hd"><h3>Reconciliación numérica &amp; Fichero</h3></div>
      <div class="cap-bullets" style="margin-bottom:16px">${recons}</div>
      <div class="tiles">
        <div class="tile"><div class="tl">Archivo</div><div class="tv" style="font-size:13px;word-break:break-all">${esc(f.name || 'n/d')}</div><div class="ts">${f.size ? (f.size / 1024).toFixed(0) + ' KB' : ''}</div></div>
        <div class="tile"><div class="tl">Título (A1)</div><div class="tv" style="font-size:13px">${esc(f.title || 'n/d')}</div><div class="ts">pestaña ANALYTICS</div></div>
        <div class="tile"><div class="tl">Cierre detectado</div><div class="tv">${d.monthLabel}</div><div class="ts">${d.closedMax} meses con datos · ${esc(d.periodCode || 'n/d')}</div></div>
      </div>
      <details class="fold"><summary>Metodología de cálculo</summary><div class="note" style="margin-top:6px">
      <b>Forecast run-rate</b>: YTD real + (total ${PY} − YTD ${PY}) × (YTD real ÷ YTD ${PY}). Mantiene la estacionalidad del año anterior al ritmo actual.<br>
      <b>YTD + ppto restante</b>: YTD real + presupuesto de los meses que faltan.<br>
      <b>Rango ±1σ</b>: desviación típica de la ratio mensual real/${PY} en los meses cerrados (mínimo 3%), combinada para los meses restantes.<br>
      <b>Utilización y tarifas</b>: medias ponderadas por horas (disponibles o facturadas).</div></details></div></div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Datos mensuales</h3><div class="ctrls">${segHtml('datosM', m, [['rev', 'Ingresos'], ['gp', 'GP'], ['ebitda', 'EBITDA']])}<button type="button" class="ed-btn" id="csv-mes">Exportar CSV</button></div></div>${mt}</div>
    <div class="card" style="margin-top:24px"><div class="card-hd"><h3>Mapeo de filas y cobertura del Excel</h3><div class="ctrls"><span class="meta">fila · etiqueta · cobertura 12 meses</span><button type="button" class="ed-btn" id="csv-map">Exportar CSV</button></div></div><div class="tbl-wrap" style="max-height:420px;overflow:auto"><table class="tbl"><thead><tr><th>Concepto</th><th>Fila</th><th style="text-align:left">Etiqueta en el Excel</th><th>Cobertura ${FY}</th><th>Real YTD</th><th>${PY} YTD</th><th>Objetivo FY</th></tr></thead><tbody>${mrows}</tbody></table></div></div>`);

  fillBars(el);
  $('#csv-mes').addEventListener('click', () => {
    const hdr = [`${MET[m]} (k€)`, ...MONTHS, 'YTD', 'FY'];
    const r1 = [`Real ${FY}`, ...s.am.map((v, i) => i < n ? f0(v) : ''), f0(s.actYTD), f0(s.forecast)];
    const r2 = ['Presupuesto', ...s.tm.map(v => v ? f0(v) : ''), f0(s.tmYTD), f0(s.tgt)];
    const r3 = ['Delta vs ppto', ...s.am.map((v, i) => i < n && s.tm[i] ? sign(v - s.tm[i]) : ''), sign(s.actYTD - s.tmYTD), ''];
    const r4 = [PY, ...s.pm.map(v => f0(v)), f0(s.pyYTD), f0(s.pyTot)];
    exportCSV(`bu-datos-${m}-${d.monthLabel}.csv`, hdr, [r1, r2, r3, r4]);
  });
  $('#csv-map').addEventListener('click', () => {
    const hdr = ['Concepto', 'Fila Excel', 'Etiqueta Columna A', 'Real YTD', `${PY} YTD`, 'Objetivo FY'];
    exportCSV(`bu-mapeo-filas-${d.monthLabel}.csv`, hdr, MAP.map(([nm, r, sr]) => [nm, r, rowLabel(r) || '', sr ? (sr.type === 'ratio' ? pct(sr.actYTD) : f0(sr.actYTD)) : 'n/d', sr ? (sr.pyYTD ? (sr.type === 'ratio' ? pct(sr.pyYTD) : f0(sr.pyYTD)) : '0') : 'n/d', sr && sr.tgt ? f0(sr.tgt) : 'n/d']));
  });
}

const VIEWS = { resumen: vResumen, puente: vPuente, pyl: vPyl, lineas: vLineas, calidad: vCalidad, capacidad: vCapacidad, escenarios: vEscenarios, datos: vDatos };

function summaryText() {
  const d = D, n = d.closed, a = (s) => s.att != null ? pct0(s.att) + ' del ppto' : 'sin ppto';
  const origTot = d.revOwn.actYTD + d.revExt.actYTD || d.rev.actYTD || 1;
  const hasGm = !!(d.gpOrigin && d.gpOrigin.ok);
  const splitLine = (d.revOwn.actYTD || d.revExt.actYTD)
    ? `  · Propio: ${fM(d.revOwn.actYTD)} M€ (${pct0(d.revOwn.actYTD / origTot)}${hasGm && d.revOwn.actYTD ? ', %GM ' + pct(d.gmOwn.ytd) : ''}) · Subc. BU/RSO: ${fM(d.revExt.actYTD)} M€ (${pct0(d.revExt.actYTD / origTot)}${hasGm && d.revExt.actYTD ? ', %GM ' + pct(d.gmExt.ytd) : ''})`
    : null;
  return [
    `BU Data & Analytics AI · ${FY} · cierre a ${d.monthLabel} (${n}/12)`, '',
    `Ingresos: ${fM(d.rev.actYTD)} M€ (${a(d.rev)}, ${dRel(d.rev.actYTD, d.rev.pyYTD).val} vs ${PY})`,
    splitLine,
    `GP Ejecución: ${fM(d.gp.actYTD)} M€ (${a(d.gp)}, ${dRel(d.gp.actYTD, d.gp.pyYTD).val} vs ${PY}), %GM ${pct(d.gm.ytd)}`,
    `EBITDA: ${fM(d.ebitda.actYTD)} M€ (${a(d.ebitda)}, ${dRel(d.ebitda.actYTD, d.ebitda.pyYTD).val} vs ${PY})`,
    `Utilización ${pct(d.util.actYTD)} · Heads ${f0(d.heads.actYTD)} · Subcontratación ${pct(d.sub.actYTD)}`, '',
    `Forecast de cierre: ingresos ${fM(d.rev.forecast)} M€ (${pct0(d.rev.forecast / d.rev.tgt)} del objetivo), GP ${fM(d.gp.forecast)} M€ (${pct0(d.gp.forecast / d.gp.tgt)}), EBITDA ${fM(d.ebitda.forecast)} M€ (${pct0(d.ebitda.forecast / d.ebitda.tgt)})`, '',
    'Señales:'
  ].filter(v => v !== null).concat(signals(d).slice(0, 5).map(s => '- ' + s.x)).join('\n');
}

/* ═══ SHELL: Toast, Navegación, Excel Loader, 11 Temas, Impresión ═══ */
let toastT;
function toast(msg, err) {
  const t = $('#toast'); t.textContent = msg; t.className = err ? 'err' : ''; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, err ? 7000 : 3000);
}

function renderMonths() {
  $('#months').innerHTML = MONTHS.map((m, i) => `<button type="button" class="m-chip" data-act="cut" data-val="${i + 1}" aria-pressed="${D.closed === i + 1}" ${i + 1 > D.closedMax ? 'disabled' : ''} title="${i + 1 > D.closedMax ? 'Mes sin datos reales' : 'Ver cierre a ' + m}">${m}</button>`).join('');
  $('#tb-note').textContent = D.closed < D.closedMax ? `Viendo cierre de ${D.monthLabel} · último mes con datos: ${MONTHS[D.closedMax - 1]}` : `Último mes cerrado: ${D.monthLabel}`;
  $('#period').textContent = `${FY} · ${D.closed}/12 · ${D.monthLabel}`;
}
function render(anim = true) {
  if (!D) return;
  ANIM = anim; tipHide();
  try { VIEWS[S.view](); } catch (err) { console.error(err); toast('Error al pintar la vista: ' + err.message, true); }
  ANIM = true;
}
function go(v, push = true) {
  if (!VIEWS[v]) v = 'resumen';
  S.view = v; S.editSig = null;
  const idx = Math.max(0, VIEW_META.findIndex(x => x.k === v)), meta = VIEW_META[idx];
  $$('.view').forEach(s => {
    const on = s.id === 'v-' + v;
    s.classList.toggle('active', on);
    s.classList.remove('is-entering');
    if (on && !reduceMotion()) {
      void s.offsetWidth;
      s.classList.add('is-entering');
    }
  });
  $$('.vtab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === v)));
  $$('.pager-link').forEach(b => b.setAttribute('aria-current', String(b.dataset.v === v)));
  $$('#pagerDropdownList button').forEach(b => b.setAttribute('aria-current', String(b.dataset.v === v)));
  const circle = $('#pagerCircle'); if (circle) circle.style.transform = `translate3d(${idx * 24 + 2}px, 0, 0)`;
  $('#bandFolioLeft').textContent = meta.folio;
  $('#bandTitle').textContent = meta.title;
  $('#pagerMobileNum').textContent = meta.num;
  if (push) { try { history.replaceState(null, '', '#' + v); } catch (e) {} }
  window.scrollTo({ top: 0, behavior: 'auto' });
  render();
}
function setCut(c) { D = buildData(c); S.cut = D.closed; S.sim = null; renderMonths(); render(); }

function showApp() {
  $('#empty').hidden = true; $('#views').hidden = false; $('#subband').hidden = false;
  $('#period').hidden = false; $('#btn-copy').hidden = false; $('#btn-print').hidden = false;
}
function parseFile(file) {
  if (!/\.xlsx?$/i.test(file.name)) { toast('Arrastra un archivo Excel (.xlsx o .xls).', true); return; }
  if (typeof XLSX === 'undefined') { toast('SheetJS no disponible. Recarga la página.', true); return; }
  const rd_ = new FileReader();
  rd_.onerror = () => toast('No se pudo leer el archivo.', true);
  rd_.onload = e => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
      const ws = wb.Sheets['ANALYTICS'];
      if (!ws) throw new Error('No se encuentra la pestaña «ANALYTICS». Pestañas: ' + wb.SheetNames.join(', '));
      const grid = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null });
      setGrid(grid);
      S.file = { name: file.name, size: file.size, title: String((grid[0] || [])[0] || '') };
      S.sim = null; S.line = 'tot';
      D = buildData(null); S.cut = D.closed;
      $('#file-badge').textContent = file.name; $('#file-badge').title = file.name;
      showApp(); renderMonths(); go(location.hash.slice(1) in VIEWS ? location.hash.slice(1) : S.view, false);
      const bad = runChecks(D).filter(c => c.lvl !== 'ok').length;
      toast(bad ? `Datos cargados con ${bad} aviso${bad > 1 ? 's' : ''}. Revisa «Datos y calidad».` : `Datos cargados: cierre a ${D.monthLabel} ${FY}.`);
    } catch (err) { console.error(err); toast(err.message, true); }
  };
  rd_.readAsArrayBuffer(file);
}

/* ─── Panel de 11 Temas (7 Folio + Aampe Dark/Light + Claude Dark/Light) ─── */
const THEMES = [
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'lavender-press', name: 'Lavender Press', desc: 'Edición principal Folio: cabecera violeta, papel lila, señal bermellón.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'newsprint', name: 'Newsprint', desc: 'Papel prensa cálido, cabecera negra y tintas cobalto y ladrillo.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'night-edition', name: 'Night Edition', desc: 'Páginas carbón y cabecera ámbar para lectura nocturna.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'gazette-mono', name: 'Gazette Mono', desc: 'Negro puro sobre blanco; los grises ordenan la densidad de datos.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'swiss-poster', name: 'Swiss Poster', desc: 'Estilo Internacional rojo y negro con contrapunto cobalto.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'forest-ochre', name: 'Forest & Ochre', desc: 'Verdes de archivo botánico, ocre y óxido sobre papel avena.' },
  { group: 'Folio Editorial (WCAG 2.2 AA)', id: 'riso-pastel', name: 'Riso Pastel', desc: 'Risografía a dos tintas: rosa flúor y azul medio sobre crema.' },
  { group: 'BU Analytics Originales', id: 'aampe-dark', name: 'Aampe · Oscuro', desc: 'Tema original BU naranja primario sobre pizarra oscura (Inter).' },
  { group: 'BU Analytics Originales', id: 'aampe-light', name: 'Aampe · Claro', desc: 'Tema original BU naranja quemado sobre superficie luminosa (Inter).' },
  { group: 'BU Analytics Originales', id: 'claude-dark', name: 'Claude · Oscuro', desc: 'Tema original BU verde menta sobre azul marino profundo (DM Sans).' },
  { group: 'BU Analytics Originales', id: 'claude-light', name: 'Claude · Claro', desc: 'Tema original BU verde esmeralda sobre gris azulado claro (DM Sans).' },
];

function initThemePanel() {
  const STORAGE_KEY = 'folio.theme.v1', DEFAULT_THEME = 'lavender-press';
  const panel = $('#themePanel'), inner = $('#themePanelInner'), btn = $('#themePanelBtn');
  const closeBtn = $('#themePanelClose'), list = $('#themeList'), resetBtn = $('#themeReset');
  const themeMeta = $('meta[name="theme-color"]');

  let curGroup = '';
  THEMES.forEach(t => {
    if (t.group !== curGroup) {
      curGroup = t.group;
      const gEl = document.createElement('div');
      gEl.className = 'theme-group-hd';
      gEl.textContent = curGroup;
      list.appendChild(gEl);
    }
    const lbl = document.createElement('label');
    lbl.className = 'theme-opt';
    lbl.innerHTML = `<input type="radio" name="theme" value="${t.id}" class="theme-radio">
      <span class="theme-opt-body">
        <span class="theme-swatch" data-swatch="${t.id}" aria-hidden="true"><span class="sw-band"></span><span class="sw-mid"><span class="sw-line"></span><span class="sw-bars"><i></i><i></i><i></i></span></span><span class="sw-ramp"><i></i><i></i><i></i><i></i><i></i><i></i></span></span>
        <span class="theme-opt-text"><span class="theme-opt-name">${esc(t.name)}</span><span class="theme-opt-desc">${esc(t.desc)}</span></span>
        <span class="theme-opt-mark" aria-hidden="true"></span>
      </span>`;
    list.appendChild(lbl);
  });

  const radios = $$('.theme-radio', list);
  function applyTheme(id, persist = true) {
    const tObj = THEMES.find(x => x.id === id) || THEMES[0];
    document.documentElement.setAttribute('data-theme', tObj.id);
    radios.forEach(r => { r.checked = r.value === tObj.id; });
    resetBtn.disabled = tObj.id === DEFAULT_THEME;
    const bandColor = getComputedStyle(document.documentElement).getPropertyValue('--band').trim();
    if (themeMeta && bandColor) themeMeta.setAttribute('content', bandColor);
    if (persist) { try { localStorage.setItem(STORAGE_KEY, tObj.id); } catch (_) {} }
    if (D) requestAnimationFrame(() => render(false));
  }

  radios.forEach(r => r.addEventListener('change', () => {
    if (!r.checked) return;
    document.documentElement.classList.add('theme-fading');
    applyTheme(r.value, true);
    setTimeout(() => document.documentElement.classList.remove('theme-fading'), 320);
  }));
  resetBtn.addEventListener('click', () => {
    applyTheme(DEFAULT_THEME, false);
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  });

  const openPanel = () => {
    if (panel.open) return;
    document.documentElement.classList.add('panel-open');
    panel.showModal(); btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => panel.classList.add('is-open'));
  };
  const closePanel = () => {
    if (!panel.open) return;
    panel.classList.remove('is-open');
    setTimeout(() => {
      if (panel.open) panel.close();
      btn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('panel-open');
    }, 240);
  };
  btn.addEventListener('click', () => panel.open ? closePanel() : openPanel());
  closeBtn.addEventListener('click', closePanel);
  panel.addEventListener('cancel', e => { e.preventDefault(); closePanel(); });
  panel.addEventListener('click', e => {
    if (e.target !== panel) return;
    const r = inner.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closePanel();
  });

  applyTheme(document.documentElement.getAttribute('data-theme') || DEFAULT_THEME, false);
}

/* ─── Inicialización & Eventos ─── */
function initApp() {
  initThemePanel();

  /* Mobile pager menu */
  const ddList = $('#pagerDropdownList'), toggleBtn = $('#pagerToggle'), dd = $('#pagerMenu');
  VIEW_META.forEach(m => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" data-v="${m.k}"><span class="mono">${m.num}</span><span>${esc(m.title)}</span></button>`;
    li.querySelector('button').addEventListener('click', () => {
      dd.hidden = true; toggleBtn.setAttribute('aria-expanded', 'false');
      if (D) go(m.k);
    });
    ddList.appendChild(li);
  });
  toggleBtn.addEventListener('click', () => {
    const exp = toggleBtn.getAttribute('aria-expanded') === 'true';
    dd.hidden = exp; toggleBtn.setAttribute('aria-expanded', String(!exp));
  });
  $('#pagerPrev').addEventListener('click', () => { if (!D) return; const i = VIEW_META.findIndex(x => x.k === S.view); go(VIEW_META[Math.max(0, i - 1)].k); });
  $('#pagerNext').addEventListener('click', () => { if (!D) return; const i = VIEW_META.findIndex(x => x.k === S.view); go(VIEW_META[Math.min(VIEW_META.length - 1, i + 1)].k); });
  $$('.pager-link').forEach(b => b.addEventListener('click', () => { if (D) go(b.dataset.v); }));
  $$('.vtab').forEach(b => b.addEventListener('click', () => { if (D) go(b.dataset.v); }));

  /* Glosario toggle */
  const glBtn = $('#btn-glossary'), glPanel = $('#glossary-panel');
  glBtn.addEventListener('click', () => {
    const open = glBtn.getAttribute('aria-expanded') === 'true';
    glBtn.setAttribute('aria-expanded', String(!open));
    glPanel.hidden = open;
  });

  /* Selector de mes de cierre (#months) */
  $('#months').addEventListener('click', e => {
    const t = e.target.closest('[data-act="cut"]');
    if (t && D && !t.disabled) setCut(+t.dataset.val);
  });

  /* Delegación de eventos en contenido */
  const mainEl = $('#main');
  mainEl.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t || !D) return;
    const a = t.dataset.act;
    if (a === 'cut') return setCut(+t.dataset.val);
    if (a === 'seg') { S[t.dataset.grp] = t.dataset.val; return render(); }
    if (a === 'line') { S.line = t.dataset.val; return render(); }
    if (a === 'gotoline') { S.line = t.dataset.val; return go('lineas'); }
    if (a === 'sort') { const k = t.dataset.k; S.sort = S.sort.k === k ? { k, dir: -S.sort.dir } : { k, dir: k === 'n' ? 1 : -1 }; return render(false); }
    if (a === 'sigmore') { S.sigAll = !S.sigAll; return render(false); }
    if (a === 'signote') { S.editSig = t.dataset.id; render(false); const i = $('#sig-in'); if (i) i.focus(); return; }
    if (a === 'sigsave') { const v = ($('#sig-in').value || '').trim(), k = D.closed + '|' + t.dataset.id; if (v) NOTES[k] = v; else delete NOTES[k]; saveNotes(); S.editSig = null; return render(false); }
    if (a === 'sigdel') { delete NOTES[D.closed + '|' + t.dataset.id]; saveNotes(); return render(false); }
    if (a === 'simreset') { simInit(); return simUpdate(true); }
    if (a === 'simpreset') { simApplyPreset(t.dataset.val); return simUpdate(true); }
    if (a === 'simreq') { simRequired(t.dataset.w); return simUpdate(true); }
  });
  mainEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('tr.click')) { S.line = e.target.dataset.val; render(); }
    if (e.key === 'Enter' && e.target.matches('[data-act="gotoline"]')) { S.line = e.target.dataset.val; go('lineas'); }
    if (e.key === 'Enter' && e.target.id === 'sig-in') { const b = $('[data-act="sigsave"]'); if (b) b.click(); }
    if (e.key === 'Escape' && S.editSig) { S.editSig = null; render(); }
  });
  mainEl.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.sim; if (k && S.sim) { S.sim[k] = parseFloat(e.target.value); simUpdate(false); } });
  mainEl.addEventListener('mousemove', e => { const c = e.target.closest('[data-tip]'); if (c) tipShow(c.dataset.tip, e); });
  mainEl.addEventListener('mouseout', e => { if (e.target.closest('[data-tip]') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-tip]'))) tipHide(); });
  window.addEventListener('scroll', tipHide, { passive: true });

  /* Carga de Excel & Drag-and-Drop */
  $('#browse').addEventListener('click', () => $('#file-input').click());
  $('#btn-load').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#file-input').click(); } });
  $('#file-input').addEventListener('change', e => { if (e.target.files[0]) parseFile(e.target.files[0]); e.target.value = ''; });
  let dc = 0;
  document.addEventListener('dragenter', e => { e.preventDefault(); dc++; $('#drag-ov').classList.add('on'); });
  document.addEventListener('dragleave', () => { dc = Math.max(0, dc - 1); if (!dc) $('#drag-ov').classList.remove('on'); });
  document.addEventListener('dragover', e => e.preventDefault());
  document.addEventListener('drop', e => { e.preventDefault(); dc = 0; $('#drag-ov').classList.remove('on'); const f = e.dataTransfer.files[0]; if (f) parseFile(f); });

  /* Portapapeles & PDF / Impresión */
  $('#btn-copy').addEventListener('click', async () => {
    const t = summaryText();
    try { await navigator.clipboard.writeText(t); toast('Resumen copiado al portapapeles.'); }
    catch (_) {
      const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Resumen copiado al portapapeles.'); } catch (e2) { toast('No se pudo copiar manualmente.', true); }
      ta.remove();
    }
  });
  $('#btn-print').addEventListener('click', () => window.print());
  let printPrev = null;
  window.addEventListener('beforeprint', () => {
    if (!D) return;
    printPrev = { theme: document.documentElement.getAttribute('data-theme'), view: S.view };
    document.documentElement.setAttribute('data-theme', 'gazette-mono');
    ANIM = false;
    Object.keys(VIEWS).forEach(v => { S.view = v; try { VIEWS[v](); } catch (err) { console.error(err); } });
    S.view = printPrev.view; ANIM = true;
  });
  window.addEventListener('afterprint', () => {
    if (!printPrev) return;
    document.documentElement.setAttribute('data-theme', printPrev.theme);
    printPrev = null; render(false);
  });

  /* Atajos de teclado Folio (1-8, J/K, G rejilla, Esc) */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { tipHide(); dd.hidden = true; toggleBtn.setAttribute('aria-expanded', 'false'); return; }
    if ($('#themePanel').open || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const k = e.key.toLowerCase();
    if (k === 'g') { e.preventDefault(); $('#gridOverlay').classList.toggle('is-on'); return; }
    if (!D) return;
    const idx = VIEW_META.findIndex(x => x.k === S.view);
    if (k === 'j') { e.preventDefault(); go(VIEW_META[Math.min(VIEW_META.length - 1, idx + 1)].k); }
    else if (k === 'k') { e.preventDefault(); go(VIEW_META[Math.max(0, idx - 1)].k); }
    else if (/^[1-8]$/.test(e.key)) { e.preventDefault(); go(VIEW_META[parseInt(e.key, 10) - 1].k); }
  });

  /* Redibujo al redimensionar */
  let lastW = 0, rT;
  new ResizeObserver(es => {
    const w = Math.round(es[0].contentRect.width);
    if (Math.abs(w - lastW) < 2) return;
    lastW = w; clearTimeout(rT); rT = setTimeout(() => render(false), 160);
  }).observe($('#main'));

  $('#ver').textContent = VERSION;
  const h0 = location.hash.slice(1);
  if (VIEWS[h0]) S.view = h0;
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
