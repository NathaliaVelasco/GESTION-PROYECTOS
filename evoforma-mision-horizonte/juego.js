/* Misión Horizonte: motor del juego. Los textos están en contenido.js */
{
const K = window.CONTENIDO, $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MED = ['Confianza y Personas', 'Resultados e Innovación', 'Sostenibilidad y Futuro'];
const JUEGO = { laberinto: 'Laberinto', colorear: 'Colorear', rompecabezas: 'Rompecabezas', cierre: 'Cierre' };
const nuevo = () => ({ v: 1, at: 0, m: [50, 50, 50], hecho: {}, pintura: {}, votos: {}, pasos: {}, libre: 0 });
const limpio = d => { // lo guardado se valida antes de usarlo
  const s = nuevo(); if (!d || d.v !== 1) return s;
  s.at = +d.at || 0; s.m = [0, 1, 2].map(i => Math.min(100, Math.max(0, +(d.m || [])[i] || 0)));
  for (const k in d.hecho || {}) if (/^[0-7]-[0-4]$/.test(k)) s.hecho[k] = { n: +d.hecho[k].n || 0, msg: String(d.hecho[k].msg || '').slice(0, 140) };
  for (const w of [2, 3]) for (const z in (d.pintura || {})[w] || {}) (s.pintura[w] ??= {})[+z] = (+d.pintura[w][z] || 0) % 6;
  s.libre = d.libre ? 1 : 0;
  for (const n of [1, 2, 3, 4]) if (d.pasos?.[n]) s.pasos[n] = 1;
  for (const p in d.votos || {}) if (K.piezas[p]) s.votos[p] = +d.votos[p] || 0;
  return s;
};
let S = nuevo(), ses = null, db = null, dbOk = false, cola = Promise.resolve();
try { S = limpio(JSON.parse(localStorage.getItem('mision-horizonte'))); } catch {}
const guardar = () => {
  S.at = Date.now(); const copia = JSON.parse(JSON.stringify(S));
  try { localStorage.setItem('mision-horizonte', JSON.stringify(copia)); } catch {}
  if (dbOk) cola = cola.then(() => db.doc('mision/temporada1').set(copia)).catch(() => {});
};
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const baraja = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ico = (p, w = 150) => `<img class="ico" src="img/${p}.webp" width="${w}" height="${w}" alt="">`;

/* Medidores: subir cuesta más cuanto más alto están */
const mover = d => {
  const antes = [...S.m]; S.m = S.m.map((v, i) => Math.max(0, Math.min(100, d[i] > 0 ? v + d[i] * (100 - v) / 220 : v + d[i] * v / 60)));
  guardar(); return `<div class="delta">${S.m.map((v, i) => v === antes[i] ? '' : `<span>${v > antes[i] ? '▲' : '▼'} ${MED[i].split(' ')[0]}</span>`).join('')}</div>`;
};
const meds = () => S.m.map((v, i) => `<div class="med"><b><span>${MED[i]}</span><span>${Math.round(v)}</span></b><div class="bar"><i style="width:${v}%"></i></div></div>`).join('');
const pintaMeds = () => { const e = $('medsSes'); if (e) e.innerHTML = meds(); };

/* Ventana de diálogo */
const dlg = $('dlg'); dlg.addEventListener('cancel', e => { if (!dlg.dataset.libre) e.preventDefault(); });
const abrir = (html, libre) => { dlg.dataset.libre = libre ? '1' : ''; $('dg').innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
const boton = (txt, fn) => { const b = document.createElement('button'); b.className = 'pri'; b.textContent = txt; b.style.marginTop = '14px'; b.onclick = fn; $('dg').append(b); b.focus(); };
const capsula = (p, fin, txt = 'Seguir') => {
  const x = K.piezas[p];
  abrir(`<div class="cap">${ico(p)}<div><span class="mut">${x.g === 'talento' ? 'Talento personal' : 'Capacidad colectiva'}</span><h3>${x.n}</h3><p style="font-weight:700;color:var(--txo)">${x.lema}</p><p>${x.def}</p></div></div><div class="aviso">${x.regla}</div>`, !fin);
  boton(fin ? txt : 'Cerrar', () => { dlg.close(); fin && fin(); });
};

/* Gran Célula: 6 capacidades adentro, 8 talentos afuera */
const pt = (r, a) => [300 + r * Math.cos(a), 300 + r * Math.sin(a)].map(n => n.toFixed(1)).join(' ');
const sector = (r0, r1, a, b) => `M${pt(r0, a)}L${pt(r1, a)}A${r1} ${r1} 0 0 1 ${pt(r1, b)}L${pt(r0, b)}A${r0} ${r0} 0 0 0 ${pt(r0, a)}Z`;
const luz = p => { const w = K.semanas.findIndex(s => s.p.includes(p)); return [0, 1, 2, 3, 4].filter(d => S.hecho[w + '-' + d]).length; };
const anillo = (sel) => {
  const G = g => Object.keys(K.piezas).filter(p => K.piezas[p].g === g);
  const aro = (ps, r0, r1, ti) => ps.map((p, i) => {
    const n = ps.length, a = -Math.PI / 2 + i * 2 * Math.PI / n, b = a + 2 * Math.PI / n, m = (a + b) / 2, r = (r0 + r1) / 2, l = luz(p), [x, y] = pt(r, m).split(' ');
    return `<g class="pz" data-p="${p}" tabindex="0" role="button" aria-label="${K.piezas[p].n}, jugada por ${l} de 5 grupos"><path d="${sector(r0, r1, a, b)}" fill="${sel === p ? '#111' : l ? ti[l > 2 ? 1 : 0] : ti[3]}" stroke="#fff" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${ti[2] + 4}" fill="#fff"/><image href="img/${p}.webp" x="${x - ti[2] * .75}" y="${y - ti[2] * .75}" width="${ti[2] * 1.5}" height="${ti[2] * 1.5}"/></g>`;
  }).join('');
  return `<circle cx="300" cy="300" r="296" fill="#fff"/>${aro(G('talento'), 192, 286, ['#ffa35c', '#ff6a00', 41, '#ffe6d2'])}${aro(G('capacidad'), 78, 188, ['#a5bdc5', '#6b8790', 41, '#e2eaed'])}<circle cx="300" cy="300" r="72" fill="#ff5a00"/><path d="M300 268v64M268 300h64" stroke="#fff" stroke-width="17" stroke-linecap="round"/>`;
};
const tocar = (el, sel, fn) => { const f = e => { const t = e.target.closest(sel); if (t && el.contains(t)) { if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } fn(t); } }; el.onclick = f; el.onkeydown = f; };

/* Escenas para colorear: 30 zonas cada una. Cada grupo pinta 6 */
const R = (x, y, w, h, r = 0) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}z`;
const C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const MAS = (x, y, s) => { const a = s / 3; return `M${x - a / 2} ${y - s / 2}h${a}v${a}h${a}v${a}h${-a}v${a}h${-a}v${-a}h${-a}v${-a}h${a}z`; };
const PERS = (x, y, s) => `M${x - 26 * s} ${y}v${-34 * s}q0 ${-24 * s} ${26 * s} ${-24 * s}t${26 * s} ${24 * s}v${34 * s}z` + C(x, y - 74 * s, 17 * s);
const PLANTA = (x, y) => `M${x - 20} ${y - 34}h40l-6 34h-28z` + `M${x} ${y - 34}q-46 -14 -44 -62q38 8 44 62zM${x} ${y - 34}q-14 -46 0 -92q18 44 0 92zM${x} ${y - 34}q46 -14 44 -62q-38 8 -44 62z`;
const ESC = {
  2: [ // El escenario
    R(0, 0, 900, 372), R(0, 372, 900, 148),
    ...[110, 280, 450, 620, 790].map((x, i) => `M${x - 14} 62L${x - 80 + (2 - i) * 24} 330H${x + 80 + (2 - i) * 24}L${x + 14} 62z`),
    R(225, 118, 450, 176, 6), R(62, 146, 130, 130, 6), R(708, 146, 130, 130, 6), MAS(450, 206, 118),
    R(120, 318, 660, 24, 4), R(140, 342, 620, 44),
    R(20, 236, 58, 140, 5), R(822, 236, 58, 140, 5),
    `M548 318l-8 -64h66l-8 64z`, PERS(516, 318, .86),
    ...[110, 280, 450, 620, 790].map(x => `M${x - 24} 24h48v26q-24 26 -48 0z`),
    PLANTA(118, 372), PLANTA(786, 372),
    ...[90, 234, 378, 522, 666, 810].map((x, i) => PERS(x, 520, i % 2 ? 1.12 : 1.28))
  ],
  3: [ // El stand
    R(0, 0, 900, 390), R(0, 390, 900, 130), `M170 420H760L840 500H90z`,
    R(170, 90, 590, 330), `M170 90L90 60V470L170 420z`, `M90 28H840V90H90z`, MAS(210, 59, 46),
    R(200, 130, 100, 140, 4), R(316, 130, 100, 140, 4), R(432, 130, 196, 118, 4),
    ...[250, 366, 530].map(x => `M${x - 3} 90h6v14q22 4 24 24h-48q2 -20 24 -24z`.replace('q22 4 24 24h-48q2 -20 24 -24', 'q20 2 22 20h-50q2 -18 22 -20')),
    `M684 420q10 -90 -4 -170h32q-12 90 -2 170z`,
    ...[[640, 236, 40], [694, 176, 46], [752, 234, 42], [696, 252, 38], [626, 176, 32], [766, 168, 34]].map(a => C(...a)),
    R(236, 338, 210, 92, 4), R(224, 322, 234, 18, 6), R(300, 352, 82, 60, 4), `M418 322v-22h22v22z` + C(429, 288, 13),
    PERS(276, 322, .8), PERS(520, 440, 1.1), PERS(586, 448, 1.22), PERS(140, 500, 1.25), PERS(808, 508, 1.3),
    `M400 470h60v10h-24v32h-12v-32h-24z`
  ]
};
const escena = (w, hoy = [], sel = -1) => ESC[w].map((d, i) => {
  const c = (S.pintura[w] || {})[i], es = hoy.includes(i) && c === undefined;
  return `<path d="${d}" data-z="${i}" fill="${c === undefined ? '#fff' : K.celulas[c].c}" stroke="${i === sel ? '#ff3c00' : es ? '#ff6a00' : '#4a565c'}" stroke-width="${i === sel ? 6 : es ? 4 : 2}" ${es && i !== sel ? 'stroke-dasharray="9 6"' : ''} stroke-linejoin="round" style="${es ? 'cursor:pointer' : ''}"/>`;
}).join('');

/* INICIO */
const mini = {
  laberinto: () => { const g = laberinto(3); return `<svg viewBox="-20 -8 580 376" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${muros(g)}<rect x="14" y="14" width="32" height="32" rx="7" fill="#ff5200"/><path d="M30 21v18M21 30h18" stroke="#fff" stroke-width="5"/></svg>`; },
  colorear: () => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ESC[2].map((d, i) => `<path d="${d}" fill="${i % 4 && i > 1 ? K.celulas[i % 6].c : '#fff'}" stroke="#4a565c" stroke-width="3"/>`).join('')}</svg>`,
  rompecabezas: () => `<svg viewBox="-160 20 920 560" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<path d="${ficha(i)}" fill="${i === 1 ? '#fff' : K.celulas[i].c}" stroke="#4a565c" stroke-width="4" ${i === 1 ? 'stroke-dasharray="12 8"' : ''}/>`).join('')}<circle cx="300" cy="300" r="66" fill="#ff5a00"/></svg>`
};
const TXT = {
  laberinto: 'Lleven el proyecto del brief al evento. En cada cruce hay un dilema: lo que decidan abre un camino o hace caer un muro más adelante.',
  colorear: 'Cada célula tiene un color. Una zona solo se pinta cuando el grupo reconoce una conducta concreta, no un elogio vago.',
  rompecabezas: 'Seis células, seis fragmentos. Encuentren qué respuesta necesita cada una y cuidado: hay piezas que encajan, pero traen un error.'
};
/* Desbloqueo: cada paso abre el que sigue y cada grupo jugado abre el siguiente. S.libre abre todo para presentar */
const abreP = n => S.libre || [1, 2, 3, 4].slice(0, n - 1).every(k => S.pasos[k]);
const abreS = (w, d) => S.libre || !!S.hecho[w + '-' + d] || (abreP(5) && (w + d === 0 || !!S.hecho[d ? w + '-' + (d - 1) : (w - 1) + '-4']));
const CAND = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2" fill="currentColor"/></svg>';
const puntosAdn = () => { try { const b = JSON.parse(localStorage.getItem('adn-evoforma-v2'))?.best; if (!b) return null; return Math.min(100, Object.entries(b).reduce((n, [k, v]) => n + (+v || 0) * (k === 'marca' || k === 'zonas' ? 1 : 2), 0)); } catch { return null; } };
const siguiente = () => { for (let w = 0; w < 8; w++) for (let d = 0; d < 5; d++) if (!S.hecho[w + '-' + d]) return [w, d]; return null; };
const inicio = () => {
  $('inicio').hidden = false; $('sesion').hidden = true;
  $('anillo').innerHTML = anillo(); $('medsInicio').innerHTML = meds();
  const s = siguiente(), va = [1, 2, 3, 4].find(n => !S.pasos[n]) || 5, jugado = Object.keys(S.hecho).length;
  $('seguir').textContent = va === 1 && !jugado ? 'Empezar la misión' : 'Continuar la misión';
  document.querySelectorAll('.paso').forEach(e => {
    const n = +e.dataset.n, ok = n < 5 ? S.pasos[n] : !s, ab = !!abreP(n), b = e.querySelector('.acc');
    e.classList.toggle('va', n === va); e.classList.toggle('ok', !!ok); e.classList.toggle('cer', !ab);
    e.querySelector('.num5').innerHTML = ok ? '✓' : ab ? n : CAND;
    e.querySelector('.est').textContent = ok ? 'Hecho' : n === va ? 'Sigue este paso' : ab ? '' : `Se abre al terminar el paso ${n - 1}`;
    b.classList.toggle('pri', n === va); b.disabled = !ab; if (b.tagName === 'A') b.hidden = !ab;
  });
  const pa = puntosAdn(); $('adnVisto').hidden = !abreP(4) || !!S.pasos[4] || !(mem.adn || pa); $('adnPts').textContent = pa ? `Llevas ${pa} de 100 puntos en este dispositivo.` : '';
  $('abrir').textContent = S.libre ? 'Volver a pedir los pasos en orden' : 'Abrir todos los pasos para presentar';  $('jugar').textContent = !abreP(5) ? 'Jugar el nivel 1' : !s ? 'Ver el cierre' : s[0] + s[1] ? `Seguir: nivel ${s[0] + 1}, ${K.dias[s[1]].toLowerCase()}` : 'Jugar el nivel 1';
  $('juegos').innerHTML = ['laberinto', 'colorear', 'rompecabezas'].map((j, i) => `<article class="jg">${mini[j]()}<div><h3>${JUEGO[j]}</h3><p>${TXT[j]}</p>${abreS([0, 2, 4][i], 0) ? `<button class="pri" data-ir="${[0, 2, 4][i]}-0">Jugar</button>` : `<button disabled>Se abre en el nivel ${[1, 3, 5][i]}</button>`}</div></article>`).join('');
  $('figJuego').innerHTML = mini.colorear();
  $('tablero').innerHTML = K.semanas.map((x, w) => `<div class="sem"><b>${w + 1}</b><div><h3>${x.t}</h3><small>${JUEGO[x.juego]}${x.p.length ? ': ' + x.p.map(p => K.piezas[p].n).join(' y ') : ': toda la célula, medidores y compromisos'}</small></div><div class="dd">${K.dias.map((n, d) => `<button data-ir="${w}-${d}" ${abreS(w, d) ? '' : 'disabled'} class="${S.hecho[w + '-' + d] ? 'ok' : ''}" aria-label="Nivel ${w + 1}, ${n}${S.hecho[w + '-' + d] ? ', jugada' : abreS(w, d) ? '' : ', bloqueado'}">${n}</button>`).join('')}</div></div>`).join('');
};
tocar($('anillo'), '.pz', t => capsula(t.dataset.p));
$('inicio').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) empezar(...b.dataset.ir.split('-').map(Number)); });
document.querySelectorAll('[data-vista]').forEach(b => { b.onclick = () => { location.hash = b.dataset.vista; }; });
$('jugar').onclick = () => empezar(...(siguiente() || [7, 4]));
$('seguir').onclick = () => irPaso([1, 2, 3, 4].find(n => !S.pasos[n]) || 5);
$('verAdn').addEventListener('click', () => { mem.adn = 1; setTimeout(inicio, 300); });
$('adnVisto').onclick = () => { hecho(4); inicio(); irPaso(5); };
$('abrir').onclick = () => { S.libre = S.libre ? 0 : 1; guardar(); inicio(); scrollTo(0, 0); };
addEventListener('focus', () => { if (!ses && !vista) inicio(); }); // al volver de la página del ADN
$('reinicio').onclick = () => { $('reinicioSi').hidden = !$('reinicioSi').hidden; };
$('reinicioSi').onclick = () => { S = nuevo(); for (const k in mem) delete mem[k]; guardar(); $('reinicioSi').hidden = true; inicio(); scrollTo(0, 0); };

/* SESIÓN */
const PASOS = ['Relevo', 'Juego', 'Cosecha', 'Compromiso'];
const empezar = (w, d) => { ses = { w, d, paso: 0, seg: 1200, pausa: false, g: null, com: [0, 0], msg: 0, m0: [...S.m] }; location.hash = `s${w + 1}-${d + 1}`; pintar(); };
const hecho = n => { S.pasos[n] = 1; guardar(); };
const irPaso = n => document.querySelector(`.paso[data-n="${n}"]`).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
const irInicio = () => { ses = null; vista = null; if (dlg.open) dlg.close(); if (location.hash && location.hash !== '#inicio') location.hash = 'inicio'; inicio(); scrollTo(0, 0); };
$('salir').onclick = irInicio;
const reloj = () => { if (ses) { $('reloj').textContent = `${Math.floor(ses.seg / 60)}:${String(ses.seg % 60).padStart(2, '0')}`; $('reloj').setAttribute('aria-label', (ses.pausa ? 'Reanudar' : 'Pausar') + ' el reloj'); $('reloj').style.opacity = ses.pausa ? .5 : 1; } };
$('reloj').onclick = () => { ses.pausa = !ses.pausa; reloj(); };
setInterval(() => { if (ses && !ses.pausa && ses.paso < 4 && ses.seg > 0) { ses.seg--; reloj(); } }, 1000);
const avanzar = () => { ses.paso++; pintar(); scrollTo(0, 0); };
const lado = html => `<aside class="lado">${html}<div class="meds" id="medsSes">${meds()}</div></aside>`;
const sig = (txt, id = 'sig') => `<button class="pri" id="${id}" style="margin-top:18px;font-size:18px;padding:14px 24px">${txt}</button>`;

const pintar = () => {
  const { w, d } = ses, X = K.semanas[w];
  vista = null; $('inicio').hidden = true; $('sesion').hidden = false; $('reloj').hidden = $('pasos').hidden = false; reloj();
  $('titulo').innerHTML = `${X.t}<small>Nivel ${w + 1}, ${K.dias[d].toLowerCase()}</small>`;
  $('pasos').innerHTML = PASOS.map((p, i) => `<span class="${i <= ses.paso ? 'on' : ''}">${p}</span>`).join('');
  [relevo, jugar, cosecha, compromiso, fin][ses.paso]();
};
const relevo = () => {
  const { w, d } = ses, k = d ? `${w}-${d - 1}` : w ? `${w - 1}-4` : '', a = S.hecho[k];
  $('esc').innerHTML = `<div class="dos"><div><h2>${w + d ? 'Reciban el proyecto' : 'Ustedes dan el primer paso'}</h2>
   <p class="grande">${a && a.msg ? `«${esc(a.msg)}»` : w + d ? 'El grupo anterior no dejó mensaje. Miren los medidores: también hablan.' : 'Un cliente nos confió su evento más importante. Lo haremos entre toda la empresa.'}</p>
   ${a && a.msg ? '<p class="mut">Mensaje del grupo anterior.</p>' : ''}<p>Formen cuatro equipos. En cada decisión conversen, voten y elijan juntos. ${K.semanas[w].p.length ? 'Hoy jugamos con:' : ''}</p>
   <div style="display:flex;flex-wrap:wrap;gap:20px">${K.semanas[w].p.map(p => `<div style="width:170px">${ico(p, 130)}<b>${K.piezas[p].n}</b></div>`).join('')}</div>${sig('Empezar el juego')}</div>${lado('<h3>Así está el proyecto</h3>')}</div>`;
  $('sig').onclick = avanzar;
};
const jugar = () => ({ laberinto: jLab, colorear: jCol, rompecabezas: jRom, cierre: jCie }[K.semanas[ses.w].juego]());

/* JUEGO 1: LABERINTO */
const NC = 9, NR = 6, U = 60, ar = (a, b) => a < b ? a + '-' + b : b + '-' + a;
const vec = i => { const c = i % NC, r = (i / NC) | 0, v = []; if (c) v.push(i - 1); if (c < NC - 1) v.push(i + 1); if (r) v.push(i - NC); if (r < NR - 1) v.push(i + NC); return v; };
const ruta = (ab, a, b) => { const de = { [a]: -1 }, q = [a]; while (q.length) { const x = q.shift(); if (x === b) break; for (const y of vec(x)) if (de[y] === undefined && ab.includes(ar(x, y))) { de[y] = x; q.push(y); } } if (de[b] === undefined) return null; const r = [b]; while (r[0] !== a) r.unshift(de[r[0]]); return r; };
const laberinto = sem => {
  for (let s = sem; ; s += 101) {
    const r = rng(s), ab = [], vis = new Set([0]), pila = [0];
    while (pila.length) { const x = pila.at(-1), n = vec(x).filter(y => !vis.has(y)); if (!n.length) { pila.pop(); continue; } const y = n[Math.floor(r() * n.length)]; vis.add(y); ab.push(ar(x, y)); pila.push(y); }
    const c = ruta(ab, 0, NC * NR - 1); if (c.length < 20 || c.length > 30) continue;
    return { ab, pos: 0, d: [c[Math.floor(c.length * .3)], c[Math.floor(c.length * .68)]], ok: [false, false], puente: [], caido: [], deuda: [], pasos: 0, rastro: [0], fin: false };
  }
};
const cerrados = ab => { const o = []; for (let i = 0; i < NC * NR; i++) for (const j of vec(i)) if (i < j && !ab.includes(ar(i, j))) o.push(ar(i, j)); return o; };
const linea = e => { const [a, b] = e.split('-').map(Number), x = (b % NC) * U, y = ((b / NC) | 0) * U; return b - a === 1 ? `M${x} ${y}v${U}` : `M${x} ${y}h${U}`; };
const muros = g => `<rect width="${NC * U}" height="${NR * U}" fill="var(--bg)"/>
  <path d="${cerrados(g.ab).filter(e => !g.caido.includes(e)).map(linea).join('')}M0 0H${NC * U}V${NR * U}H0Z" stroke="var(--wall)" stroke-width="7" stroke-linecap="round" fill="none"/>
  ${g.puente.map(e => `<path d="${linea(e)}" stroke="#1c8fa0" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round"/>`).join('')}
  ${g.caido.map(e => `<path class="cae" d="${linea(e)}" stroke="#e01500" stroke-width="14" stroke-linecap="round"/>`).join('')}`;
const META = NC * NR - 1, cen = i => [(i % NC) * U + U / 2, ((i / NC) | 0) * U + U / 2];
const jLab = () => {
  const g = ses.g ??= laberinto(ses.w * 50 + ses.d * 7 + 3), P = K.semanas[ses.w].p;
  $('esc').innerHTML = `<div class="dos"><div><svg class="lona" id="lab" viewBox="-8 -34 556 436" role="img" aria-label="Laberinto del brief al evento"></svg></div>
   ${lado(`<h3 id="labT">Encuentren el camino</h3><p id="labX">Muevan la ficha con las flechas del teclado, con estos botones o tocando una casilla en línea recta.</p><div class="pad"><span></span><button data-v="${-NC}" aria-label="Arriba">↑</button><span></span><button data-v="-1" aria-label="Izquierda">←</button><button data-v="${NC}" aria-label="Abajo">↓</button><button data-v="1" aria-label="Derecha">→</button></div><div id="labFin"></div>`)}</div>`;
  const dibuja = () => {
    $('lab').innerHTML = `<text x="0" y="-12" fill="var(--ink)" font-size="18" font-weight="800">BRIEF</text><text x="540" y="388" text-anchor="end" fill="var(--ink)" font-size="18" font-weight="800">EVENTO</text>${muros(g)}
     <polyline points="${g.rastro.map(i => cen(i).join()).join(' ')}" fill="none" stroke="#ff7a00" stroke-width="7" opacity=".45" stroke-linejoin="round" stroke-linecap="round"/>
     ${g.d.map((c, i) => { const [x, y] = cen(c); return `<circle cx="${x}" cy="${y}" r="24" fill="#fff" stroke="${g.ok[i] ? '#1c8fa0' : '#ff5200'}" stroke-width="4"/><image href="img/${P[i]}.webp" x="${x - 16}" y="${y - 16}" width="32" height="32"/>`; }).join('')}
     <path d="M${cen(META)[0] - 14} ${cen(META)[1] + 20}v-40l30 11l-30 11" fill="#ff5200" stroke="#b82a00" stroke-width="4" stroke-linejoin="round"/>
     <g id="ficha" style="transition:transform .16s"><rect x="-17" y="-17" width="34" height="34" rx="8" fill="#f04400"/><path d="M0 -9v18M-9 0h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
     ${Array.from({ length: NC * NR }, (_, i) => `<rect data-c="${i}" x="${(i % NC) * U}" y="${((i / NC) | 0) * U}" width="${U}" height="${U}" fill="transparent"/>`).join('')}`;
    pon();
  };
  const pon = () => { const [x, y] = cen(g.pos); $('ficha').style.transform = `translate(${x}px,${y}px)`; };
  const dice = (t, x) => { $('labT').textContent = t; $('labX').textContent = x; };
  const paso = v => {
    if (dlg.open || g.fin) return false; const n = g.pos + v;
    if (!vec(g.pos).includes(n) || !g.ab.includes(ar(g.pos, n))) return false;
    g.pos = n; g.pasos++; g.rastro.push(n); return !revisa();
  };
  const revisa = () => { // devuelve true si el juego interrumpe el avance
    dibuja(); const i = g.d.indexOf(g.pos);
    if (i >= 0 && !g.ok[i]) { dilema(i); return true; }
    if (g.ok[1] && g.deuda.length && ruta(g.ab, g.pos, META).length <= 5) { cobrar(); return true; }
    if (g.pos === META) { if (!g.ok[1]) { dice('Falta un cruce', 'Un proyecto no llega al evento sin pasar por el segundo dilema. Vuelvan a buscarlo.'); return true; } g.fin = true; final(); return true; }
    return false;
  };
  const dilema = i => {
    const l = K.dilemas[P[i]], x = l[ses.d % l.length];
    abrir(`<div style="display:flex;gap:16px;align-items:center">${ico(P[i], 84)}<h3>${x.t}</h3></div><p style="font-size:18px">${x.x}</p><p class="mut">Conversen un minuto. Cada equipo vota y marcan la opción con más votos.</p><div class="ops">${x.op.map((o, k) => `<button data-k="${k}">${o.t}</button>`).join('')}</div>`);
    $('dg').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const o = x.op[b.dataset.k], meta = i ? META : g.d[1]; g.ok[i] = true; let efecto;
      if (o.tipo === 'bien') {
        let mejor = null, L = ruta(g.ab, g.pos, meta).length; const L0 = L;
        for (const e of cerrados(g.ab)) { const n = ruta([...g.ab, e], g.pos, meta).length; if (n < L) { L = n; mejor = e; } }
        if (mejor) { g.ab.push(mejor); g.puente.push(mejor); }
        efecto = mejor ? `Se abrió un paso nuevo, en azul. Les ahorra ${L0 - L} casillas.` : 'El camino sigue despejado.';
      } else if (o.tipo === 'atajo') {
        const r = ruta(g.ab, g.pos, meta), n = Math.max(0, Math.min(5, r.length - 2)); g.rastro.push(...r.slice(1, n + 1)); g.pos = r[n]; g.deuda.push(x.cobro);
        efecto = `Avanzaron ${n} casillas de una vez.`;
      } else efecto = 'El camino queda igual.';
      const dl = mover({ bien: [6, 3, 6], medio: [-1, 1, -1], atajo: [-2, 9, -1] }[o.tipo]);
      dibuja(); pintaMeds();
      abrir(`<h3>${x.t}</h3><p style="font-size:18px">${o.c}</p><div class="aviso">${efecto}</div>${dl}`);
      boton('Ver la cápsula', () => capsula(P[i], () => { dice(i ? 'Lleguen al evento' : 'Busquen el segundo cruce', i ? 'La bandera marca la meta.' : 'El siguiente ícono es la otra pieza de hoy.'); revisa(); }));
    });
  };
  const cobrar = () => {
    const txt = g.deuda, r = ruta(g.ab, g.pos, META); g.deuda = [];
    if (r.length > 2) {
      const e = ar(r[1], r[2]); g.ab = g.ab.filter(a => a !== e); g.caido.push(e); g.puente = g.puente.filter(a => a !== e);
      if (!ruta(g.ab, g.pos, META)) {
        const op = cerrados(g.ab).filter(a => a !== e).map(a => [a, ruta([...g.ab, a], g.pos, META)?.length]).filter(a => a[1]).sort((a, b) => b[1] - a[1]);
        const s = op.find(a => a[1] <= 18) || op.at(-1); g.ab.push(s[0]);
      }
    }
    const dl = mover([-12, -7, -10].map(n => n * txt.length)); dibuja(); pintaMeds();
    abrir(`<h3>El atajo pasó la cuenta</h3>${txt.map(t => `<p style="font-size:18px">${t}</p>`).join('')}<div class="aviso">Cayó un muro frente a la meta. Hay que dar la vuelta.</div>${dl}`);
    boton('Buscar otra ruta', () => { dlg.close(); revisa(); });
  };
  const final = () => { dice('Llegaron al evento', `Usaron ${g.pasos} pasos. ${g.caido.length ? 'El atajo pareció más corto, hasta que dejó de serlo.' : 'Sin muros caídos: el camino responsable también llega.'}`); $('labFin').innerHTML = sig('Pasar a la cosecha'); $('sig').onclick = avanzar; $('sig').focus(); };
  document.querySelector('.pad').onclick = e => { const b = e.target.closest('[data-v]'); if (b) paso(+b.dataset.v); };
  $('lab').onclick = e => {
    const c = e.target.dataset?.c; if (c === undefined) return; const df = +c - g.pos, fila = ((+c / NC) | 0) === ((g.pos / NC) | 0);
    const v = fila ? Math.sign(df) : df % NC === 0 ? Math.sign(df) * NC : 0; if (!v) return;
    let n = Math.abs(df / v); while (n-- > 0 && paso(v)); };
  ses.tecla = v => paso(v); dibuja(); if (g.fin) final(); else if (g.ok[0]) revisa();
};
addEventListener('keydown', e => { const v = { ArrowUp: -NC, ArrowDown: NC, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (v && ses?.paso === 1 && K.semanas[ses.w].juego === 'laberinto') { e.preventDefault(); ses.tecla?.(v); } });

/* JUEGO 2: COLOREAR */
const jCol = () => {
  const w = ses.w, P = K.semanas[w].p, zs = ESC[w].map((_, i) => i).filter(i => i % 5 === ses.d);
  if (!ses.g) { S.pintura[w] ??= {}; zs.forEach(z => delete S.pintura[w][z]); ses.g = { usa: [], sel: zs[0] }; }
  const g = ses.g;
  const dibuja = () => {
    const k = g.usa.length, falta = zs.filter(z => S.pintura[w][z] === undefined); if (!falta.includes(g.sel)) g.sel = falta[0] ?? -1;
    $('esc').innerHTML = `<div class="dos"><div><svg class="lona" id="mural" style="background:#fff" viewBox="0 0 900 520" role="img" aria-label="Mural para colorear">${escena(w, zs, g.sel)}</svg><p class="mut">Zonas naranjas: las de hoy. El resto es de los demás grupos.</p></div>
     ${lado(k < 6 ? `<h3>${K.piezas[P[k < 3 ? 0 : 1]].n}</h3><p>Toquen una zona naranja y elijan el color de una célula. Cada color se usa una sola vez: la obra necesita a las seis.</p><div class="pal">${K.celulas.map((c, i) => `<button data-c="${i}" style="background:${c.c}" ${g.usa.includes(i) ? 'disabled' : ''}>${c.n}</button>`).join('')}</div>` : `<h3>Su parte está pintada</h3><p>Ninguna célula podía hacerlo sola. Ese es el punto.</p>${sig('Pasar a la cosecha')}`)}</div>`;
    $('mural').onclick = e => { const z = +e.target.dataset?.z; if (falta.includes(z)) { g.sel = z; dibuja(); } };
    document.querySelectorAll('.pal button').forEach(b => b.onclick = () => pregunta(+b.dataset.c));
    if (k === 6) $('sig').onclick = avanzar;
  };
  const pregunta = c => {
    const k = g.usa.length, p = P[k < 3 ? 0 : 1], q = K.conductas[p][k % 3], op = baraja([[q.ok, ''], ...q.no], rng(w * 90 + k * 13 + ses.d));
    abrir(`<div style="display:flex;gap:16px;align-items:center">${ico(p, 84)}<h3>Color de ${K.celulas[c].n}</h3></div><p style="font-size:18px">¿Cuál de estas frases describe una conducta que demuestra <b>${K.piezas[p].n.toLowerCase()}</b>?</p><div class="ops">${op.map((o, i) => `<button data-k="${i}">${o[0]}</button>`).join('')}</div><div id="pista" aria-live="polite"></div>`);
    let fallas = 0;
    $('dg').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const o = op[b.dataset.k]; if (o[1]) { fallas++; b.disabled = true; $('pista').innerHTML = `<div class="aviso">${o[1]}</div>`; return; }
      S.pintura[w][g.sel] = c; g.usa.push(c); const dl = mover(fallas ? [1, 1, 1] : [3, 2, 2]); dibuja();
      abrir(`<h3>Zona pintada</h3><p style="font-size:18px">${q.ok}</p><div class="aviso">En voz alta: ¿quién de ${K.celulas[c].n} ha hecho algo así? Cuéntenlo con el momento y el hecho.</div>${dl}`);
      boton('Listo, ya lo contamos', () => k === 2 || k === 5 ? capsula(p, () => {}) : dlg.close());
    });
  };
  dibuja();
};

/* JUEGO 3: ROMPECABEZAS */
const ficha = i => {
  const a = -Math.PI / 2 + i * Math.PI / 3, b = a + Math.PI / 3;
  return `M${pt(74, a)}L${pt(150, a)}A25 25 0 0 1 ${pt(196, a)}L${pt(276, a)}A276 276 0 0 1 ${pt(276, b)}L${pt(196, b)}A25 25 0 0 0 ${pt(150, b)}L${pt(74, b)}A74 74 0 0 0 ${pt(74, a)}Z`;
};
const jRom = () => {
  const w = ses.w, P = K.semanas[w].p, F = K.fragmentos[w], g = ses.g ??= { sel: 0, ok: [], mal: [], cap: [] };
  const todas = baraja([...F.casos.map((c, i) => ({ t: c.ok, i })), ...F.trampas.map((c, i) => ({ t: c[0], i: -1 - i }))], rng(w * 31 + ses.d * 5 + 1));
  const dibuja = aviso => {
    const fin = g.ok.length === 6, c = F.casos[g.sel];
    $('esc').innerHTML = `<div class="dos" style="grid-template-columns:${innerWidth > 860 ? 'minmax(0,1.1fr) minmax(300px,1fr)' : '1fr'}"><div><svg class="lona" id="rom" viewBox="0 0 600 600" style="max-height:74vh" role="group" aria-label="La Gran Célula en seis fragmentos">${F.casos.map((x, i) => {
      const m = -Math.PI / 2 + (i + .5) * Math.PI / 3, [X, Y] = pt(186, m).split(' '), ok = g.ok.includes(i), k = K.celulas[x.cel];
      return `<g class="pz" data-s="${i}" tabindex="0" role="button" aria-label="${k.n}${ok ? ', completa' : ''}"><path d="${ficha(i)}" fill="${ok ? k.c : '#fff'}" stroke="${i === g.sel && !fin ? '#ff3c00' : '#5f737c'}" stroke-width="${i === g.sel && !fin ? 8 : 3}" ${ok ? '' : 'stroke-dasharray="12 8"'}/>${ok ? `<circle cx="${X}" cy="${Y - 14}" r="33" fill="#fff"/><image href="img/${P[x.p]}.webp" x="${X - 23}" y="${Y - 37}" width="46" height="46"/>` : ''}<text x="${X}" y="${+Y + (ok ? 40 : 6)}" text-anchor="middle" font-size="17" font-weight="700" fill="#111">${k.n.split(' ').map((s, j, a) => `<tspan x="${X}" dy="${j ? 19 : a.length > 1 && !ok ? -8 : 0}">${s}</tspan>`).join('')}</text></g>`; }).join('')}<circle cx="300" cy="300" r="68" fill="#f04a00"/><text x="300" y="306" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">Clientes</text></svg></div>
     <div>${fin ? `<h2>La célula está completa</h2><p>Cada fragmento resolvía algo distinto. Juntos sostienen al cliente.</p>${sig('Pasar a la cosecha')}` : `<h3>${K.celulas[c.cel].n}: ${K.piezas[P[c.p]].n.toLowerCase()}</h3><p style="font-size:19px;font-weight:600">${c.n}</p><div id="av" aria-live="polite">${aviso ? `<div class="aviso">${aviso}</div>` : '<p class="mut">Elijan el fragmento que responde. Pueden arrastrarlo al círculo o tocarlo.</p>'}</div>
     <div class="bandeja">${todas.filter(f => !g.ok.includes(f.i)).map(f => `<button class="frag ${g.mal.includes(f.i) ? 'mal' : ''}" ${g.mal.includes(f.i) ? 'disabled' : ''} data-f="${f.i}">${f.t}</button>`).join('')}</div>`}<div class="lado"><div class="meds" id="medsSes">${meds()}</div></div></div></div>`;
    tocar($('rom'), '[data-s]', t => { const i = +t.dataset.s; if (!g.ok.includes(i)) { g.sel = i; dibuja(); } });
    if (fin) $('sig').onclick = avanzar;
    document.querySelectorAll('.frag').forEach(arrastre);
  };
  const poner = (f, s) => {
    if (g.ok.includes(s)) return; g.sel = s;
    if (f < 0) { g.mal.push(f); mover([-4, -3, -4]); return dibuja(`Encaja, pero trae un error. ${F.trampas[-1 - f][1]}`); }
    if (f !== s) return dibuja('Es una buena respuesta, pero para otra célula. Vuelvan a leer el caso.');
    g.ok.push(s); mover([3, 3, 3]); const p = F.casos[s].p; g.sel = F.casos.findIndex((_, i) => !g.ok.includes(i)); if (g.sel < 0) g.sel = 0; dibuja('Encajó. Siguiente célula.');
    if (!g.cap.includes(p) && F.casos.every((c, i) => c.p !== p || g.ok.includes(i))) { g.cap.push(p); capsula(P[p], () => {}); }
  };
  const arrastre = b => {
    let x0, y0, mov = false, r;
    b.onpointerdown = e => { if (e.pointerType === 'touch' || e.button) return; x0 = e.clientX; y0 = e.clientY; mov = false; r = b.getBoundingClientRect(); b.setPointerCapture(e.pointerId); };
    b.onpointermove = e => { if (x0 === undefined) return; if (!mov && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) { mov = true; b.classList.add('vuela'); b.style.width = r.width + 'px'; } if (mov) { b.style.left = r.left + e.clientX - x0 + 'px'; b.style.top = r.top + e.clientY - y0 + 'px'; } };
    b.onpointerup = e => { if (x0 === undefined) return; x0 = undefined; if (mov) { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-s]'); b.classList.remove('vuela'); b.removeAttribute('style'); if (t) poner(+b.dataset.f, +t.dataset.s); } };
    b.onpointercancel = () => { x0 = undefined; b.classList.remove('vuela'); b.removeAttribute('style'); };
    b.onclick = () => { if (mov) { mov = false; return; } poner(+b.dataset.f, g.sel); };
  };
  dibuja();
};

/* SEMANA 8: CIERRE */
const jCie = () => {
  const g = ses.g ??= { v: [] }, tot = Object.values(S.hecho).reduce((a, h) => a + h.n, 0), min = Math.min(...S.m);
  const jug = Object.keys(S.hecho).filter(k => k[0] < 7).length;
  const dibuja = () => {
    $('esc').innerHTML = `<div class="dos"><div><svg id="ani2" viewBox="0 0 600 600" style="width:100%;max-height:72vh;display:block" role="group" aria-label="La Gran Célula">${anillo(g.v.at(-1))}</svg></div>
    ${lado(`<h2>La Gran Célula</h2><p>${min >= 75 ? 'Los tres medidores pasaron la marca: misión cumplida.' : 'Aún hay medidores por debajo de la marca. ¿Cuál necesita más cuidado?'}</p><p><b style="font-size:30px;font-weight:800">${jug} de 35</b> sesiones jugadas<br><b style="font-size:30px;font-weight:800">${tot}</b> microrretos asumidos</p><div class="aviso">Cada equipo toca la pieza que más cambió en su forma de trabajar. ${g.v.length ? 'Eligieron: ' + g.v.map(p => K.piezas[p].n).join(', ') + '.' : ''}</div>${g.v.length ? sig('Pasar a la cosecha') : ''}`)}</div>
    <div class="qs" style="align-items:start">${[2, 3].map(w => `<svg viewBox="0 0 900 520" style="width:100%;border:2px solid var(--line);background:#fff" role="img" aria-label="Mural del nivel ${w + 1}">${escena(w)}</svg>`).join('')}</div>`;
    tocar($('ani2'), '.pz', t => { if (g.v.length >= 4) return; const p = t.dataset.p; g.v.push(p); S.votos[p] = (S.votos[p] || 0) + 1; guardar(); dibuja(); });
    if (g.v.length) $('sig').onclick = avanzar;
  };
  dibuja();
};

/* COSECHA, COMPROMISO Y FINAL */
const cosecha = () => {
  $('esc').innerHTML = `<h2>¿Dónde vivimos esto?</h2><div class="qs">${K.semanas[ses.w].q.map(q => `<div>${q}</div>`).join('')}</div><p>Un minuto en silencio, un minuto por equipo y dos voces para todo el grupo. Hablen de hechos y situaciones, no de personas culpables.</p>${sig('Elegir el compromiso')}`;
  $('sig').onclick = avanzar;
};
const compromiso = () => {
  const P = K.semanas[ses.w].p.length ? K.semanas[ses.w].p : (ses.g?.v.length ? [...new Set(ses.g.v)].slice(0, 2) : ['autodesarrollo']);
  $('esc').innerHTML = `<h2>Me lo llevo a mi trabajo</h2><p>Cada persona elige un microrreto y se lo cuenta a alguien de otra célula. Levanten la mano y anoten cuántas lo toman.</p>
   ${P.map((p, i) => `<div class="rt">${ico(p, 96)}<div><b style="font-size:19px">${K.piezas[p].reto}</b><br><span class="mut">${K.piezas[p].n}</span></div><div class="num"><button data-n="${i}" data-v="-1" aria-label="Quitar una persona">−</button><span id="n${i}">${ses.com[i]}</span><button data-n="${i}" data-v="1" aria-label="Sumar una persona">+</button></div></div>`).join('')}
   <h3 style="margin-top:26px">Mensaje para el grupo que sigue</h3><div class="chips">${K.mensajes.map((m, i) => `<button data-m="${i}" class="${ses.msg === i ? 'on' : ''}" aria-pressed="${ses.msg === i}">${m}</button>`).join('')}</div>
   <label for="libre">O escriban el suyo, sin nombres de personas</label><br><input type="text" id="libre" maxlength="120" value="${esc(ses.libre || '')}" autocomplete="off"><br>${sig('Entregar el proyecto')}`;
  $('esc').onclick = e => {
    const b = e.target.closest('button'); if (!b || ses?.paso !== 3) return;
    if (b.dataset.n) { const i = +b.dataset.n; ses.com[i] = Math.max(0, Math.min(20, ses.com[i] + +b.dataset.v)); $('n' + i).textContent = ses.com[i]; }
    if (b.dataset.m) { ses.msg = +b.dataset.m; document.querySelectorAll('[data-m]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }
  };
  $('libre').oninput = e => { ses.libre = e.target.value; };
  $('sig').onclick = () => { S.hecho[ses.w + '-' + ses.d] = { n: ses.com[0] + ses.com[1], msg: (ses.libre || '').trim() || K.mensajes[ses.msg] }; guardar(); avanzar(); };
};
const fin = () => {
  const n = ses.d < 4 ? [ses.w, ses.d + 1] : ses.w < 7 ? [ses.w + 1, 0] : null, h = S.hecho[ses.w + '-' + ses.d];
  $('esc').innerHTML = `<div class="dos"><div><h2>${n ? 'Proyecto entregado' : 'Misión cumplida'}</h2><p class="grande">«${esc(h.msg)}»</p><p>${h.n} ${h.n === 1 ? 'persona se lleva' : 'personas se llevan'} un microrreto. ${n ? `Ahora lo recibe el ${K.dias[n[1]].toLowerCase()}${n[1] ? '' : `, en el nivel ${n[0] + 1}`}.` : 'Gracias por hacer visible lo que somos: más.'}</p>${sig('Volver al tablero')} ${n ? sig('Abrir la siguiente sesión', 'otra') : ''}</div>${lado(`<h3>Lo que cambió hoy</h3><p>${S.m.map((v, i) => `${MED[i].split(' ')[0]}: ${Math.round(ses.m0[i])} → ${Math.round(v)}`).join('<br>')}</p>`)}</div>`;
  $('sig').onclick = irInicio; if (n) { $('otra').style.cssText += ';background:transparent;color:inherit;border-color:var(--line)'; $('otra').onclick = () => { empezar(...n); scrollTo(0, 0); }; }
};

/* BIENVENIDA: vistas de bienvenida.js y diagnósticos guardados */
let vista = null;
const mem = {}, num = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v) || 0));
const limpioDx = d => {
  const D = K.diagnostico, p = d?.p || {}, t = (v, n = 40) => String(v ?? '').slice(0, n), o = { v: 1, at: +d?.at || 0, p: {}, s: {}, h: {}, a: {}, plata: {}, rev: {} };
  for (const k of ['codigo', 'area', 'antig', 'nivel', 'tipo', 'momento']) o.p[k] = t(p[k]);
  D.saber.forEach((_, i) => { if (d?.s?.[i] !== undefined) o.s[i] = num(d.s[i], -1, 3); });
  D.hacer.forEach((h, i) => { if (d?.h?.[i] !== undefined) o.h[i] = num(d.h[i], 0, 3); if (d?.rev?.[h.id]) o.rev[h.id] = num(d.rev[h.id], 1, 4); });
  for (const k of ['filtro', 'mini', 'check', 'decide', 'mide']) if (d?.a?.[k]) o.a[k] = t(d.a[k], 6000);
  D.caso.rubros.forEach((_, i) => { o.plata[i] = num(d?.plata?.[i], 0, 1e9); });
  return o;
};
const locDx = f => { let o = {}; try { o = JSON.parse(localStorage.getItem('mision-diagnosticos')) || {}; if (f) { f(o); localStorage.setItem('mision-diagnosticos', JSON.stringify(o)); } } catch {} return o; };
const M = {
  $, K, esc, sig, rng, baraja, mem, irInicio: () => irInicio(), hecho, listoPaso: n => !!S.pasos[n], aPaso: n => { irInicio(); irPaso(n); },
  saberDe: r => Object.fromEntries(Object.keys(K.diagnostico.temas).map(t => { const q = K.diagnostico.saber.map((c, i) => [c, i]).filter(a => a[0].t === t); return [t, Math.round(q.filter(a => r.s[a[1]] === 0).length / q.length * 100)]; })),
  guardaDx: async (id, r) => { await listo; if (db) try { await db.doc('diag/' + id).set(JSON.parse(JSON.stringify(r))); locDx(o => { delete o[id]; }); return true; } catch {} locDx(o => { o[id] = r; }); return false; },
  leeDx: async () => { await listo; const o = locDx(); if (db) try { (await db.collection('diag').get()).docs.forEach(s => { o[s.id] = s.data(); }); } catch {} return Object.entries(o).map(([k, d]) => [k, limpioDx(d)]); },
  borraDx: async id => { locDx(o => { delete o[id]; }); if (db) try { await db.doc('diag/' + id).delete(); } catch {} }
};
const abrirVista = v => {
  ses = null; vista = v; if (dlg.open) dlg.close(); $('inicio').hidden = true; $('sesion').hidden = false; $('reloj').hidden = $('pasos').hidden = true;
  $('titulo').innerHTML = `${VISTAS[v].t}<small>${VISTAS[v].s}</small>`; VISTAS[v].f(M); scrollTo(0, 0);
};

/* ARRANQUE */
const listo = Promise.race([window.claude?.use ? window.claude.use('db').then(d => { db = d; }).catch(() => {}) : Promise.resolve(), new Promise(f => setTimeout(f, 10000))]);
const porHash = () => { const h = location.hash.slice(1), pide = { recorrido: 2, celula: 3 }[h], q = /^#s([1-8])-([1-5])$/.exec(location.hash);
  if ((pide && !abreP(pide)) || (q && !abreS(q[1] - 1, q[2] - 1))) { irInicio(); return irPaso([1, 2, 3, 4].find(n => !S.pasos[n]) || 5); }
  if (Object.hasOwn(VISTAS, h)) { if (vista !== h) abrirVista(h); return; } const m = /^#s([1-8])-([1-5])$/.exec(location.hash); if (m) { if (!ses || ses.w !== m[1] - 1 || ses.d !== m[2] - 1) empezar(m[1] - 1, m[2] - 1); } else if (ses || vista) irInicio(); };
addEventListener('hashchange', porHash);
const arranca = d => { Object.assign(mem, d?.mem); if (d && d.ses) { ses = d.ses; pintar(); } else { inicio(); porHash(); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ ses: ses && JSON.parse(JSON.stringify(ses)), mem: JSON.parse(JSON.stringify(mem)) }));
if (hot?.ready) hot.ready(arranca); else arranca(hot?.data);
(async () => {
  try {
    await listo; if (!db) return;
    const s = await db.doc('mision/temporada1').get(); if (!s.exists && s.metadata?.fromCache) return;
    dbOk = true; if (s.exists) { const n = limpio(s.data()); if (n.at > S.at) { S = n; if (vista) return; if (!ses) inicio(); else if (ses.paso === 0) { ses.m0 = [...S.m]; pintar(); } } }
  } catch {}
})();
}
