// Mesa de trabajo: guardar, dibujos, papel para pintar y zonas para colorear.
const LLAVE = 'simone-recetas-de-amor';
let S = { tema: '', t: {}, d: {}, o: {}, x: {}, hechas: {} };  // t textos, d dibujos, o objetos, x otros
try { S = { ...S, ...JSON.parse(localStorage.getItem(LLAVE) || '{}') }; } catch (e) {}
let espera;
const escribe = () => { clearTimeout(espera); espera = 0; try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch (e) {} };
const guarda = () => { clearTimeout(espera); espera = setTimeout(escribe, 250); };
addEventListener('pagehide', escribe);
addEventListener('visibilitychange', () => document.hidden && escribe());

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const limpio = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const crea = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const calma = matchMedia('(prefers-reduced-motion:reduce)');

// Personaje: silueta de papel y trazo de lápiz
const personaje = (k, extra = '') => { const p = PERSONAJES[k]; return `<svg class="per${p.s ? '' : ' hojita'}" data-pose="${k}" viewBox="${p.v}" aria-hidden="true" ${extra}>${p.s && `<path class="s" d="${p.s}"/>`}<path class="t" fill-rule="evenodd" d="${p.t}"/></svg>`; };

// Campo de texto que se guarda solo
const campo = (id, rot, largo) => `<label class="c" for="${id}">${rot}${largo ? `<textarea id="${id}" data-t rows="${largo}">${limpio(S.t[id])}</textarea>` : `<input id="${id}" data-t autocomplete="off" value="${limpio(S.t[id])}">`}</label>`;
addEventListener('input', e => { if (e.target.matches('[data-t]')) { S.t[e.target.id] = e.target.value; guarda(); } });

const COLORES = [['Barro', '#b85a28'], ['Rojo', '#a3231d'], ['Durazno', '#f0a884'], ['Dorado', '#e3bd55'], ['Verde', '#8ea65a'], ['Oliva', '#4b5613'], ['Azul', '#7fb0c4'], ['Tierra', '#5c3a22']];

// Dibuja una lista de trazos. Los puntos van de 0 a 1000 a lo ancho.
function trazos(ctx, lista, w) {
  const f = w / 1000; ctx.lineCap = ctx.lineJoin = 'round';
  for (const s of lista) {
    ctx.globalAlpha = s.a ?? .8; ctx.strokeStyle = ctx.fillStyle = s.c; ctx.lineWidth = s.w * f; ctx.beginPath();
    const p = s.p;
    if (p.length < 4) { ctx.arc(p[0] * f, p[1] * f, s.w * f / 2, 0, 7); ctx.fill(); continue; }
    ctx.moveTo(p[0] * f, p[1] * f);
    for (let i = 2; i < p.length - 2; i += 2) ctx.quadraticCurveTo(p[i] * f, p[i + 1] * f, (p[i] + p[i + 2]) * f / 2, (p[i + 1] + p[i + 3]) * f / 2);
    ctx.lineTo(p.at(-2) * f, p.at(-1) * f); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// Papel para pintar. alto: proporción sobre 1000. encima: SVG de guía.
function papel(caja, id, { alto = 600, alfa = .8, encima = '', colores = COLORES, grueso = 14, alPunto, alSoltar, borra = true, nombre = 'Papel para dibujar' } = {}) {
  const lista = S.d[id] ||= []; let color = colores[0][1], ancho = grueso, ahora = null;
  caja.innerHTML = `<div class="util">${colores.map(([n, c], i) => `<button class="col" data-c="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${!i}"></button>`).join('')}<span class="sep"></span>
    <button class="chi" data-g="1">Trazo ancho</button>${borra ? '<button class="chi" data-z>Deshacer</button><button class="chi" data-l>Hoja nueva</button>' : ''}</div>
    <div class="papel" style="aspect-ratio:1000/${alto}"><canvas role="img" aria-label="${nombre}"></canvas><svg viewBox="0 0 1000 ${alto}">${encima}</svg></div>`;
  const cv = $('canvas', caja), ctx = cv.getContext('2d'), hoja = $('.papel', caja), fijo = document.createElement('canvas');
  const pinta = () => { ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(fijo, 0, 0); if (ahora) trazos(ctx, [ahora], cv.width); };
  const rehace = () => {
    const r = hoja.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); if (!r.width) return;
    cv.width = fijo.width = r.width * k; cv.height = fijo.height = r.height * k; trazos(fijo.getContext('2d'), lista, cv.width); pinta();
  };
  const mira = new ResizeObserver(rehace); mira.observe(hoja);
  const lugar = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.width * 1000)]; };
  cv.onpointerdown = e => {
    if (ahora || e.button) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
    ahora = { c: color, w: ancho, a: alfa, p: lugar(e) }; alPunto?.(...ahora.p, ahora.c); pinta();
  };
  cv.onpointermove = e => {
    if (!ahora || !cv.hasPointerCapture(e.pointerId)) return;
    for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
      const [x, y] = lugar(q), p = ahora.p; if (Math.hypot(x - p.at(-2), y - p.at(-1)) < 4) continue; p.push(x, y); alPunto?.(x, y, ahora.c);
    }
    pinta();
  };
  cv.onpointerup = cv.onpointercancel = () => {
    if (!ahora) return; lista.push(ahora); trazos(fijo.getContext('2d'), [ahora], cv.width); ahora = null; pinta(); guarda(); alSoltar?.(lista);
  };
  caja.onclick = e => {
    const b = e.target.closest('.util button'); if (!b) return;
    if (b.dataset.c) { color = b.dataset.c; $$('.col', caja).forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.g) { ancho = ancho === grueso ? grueso * 4 : grueso; b.setAttribute('aria-pressed', ancho !== grueso); }
    if ('z' in b.dataset) { lista.pop(); rehace(); guarda(); alSoltar?.(lista); }
    if ('l' in b.dataset) {
      if (!lista.length) return;
      if (b.dataset.seguro) { lista.length = 0; rehace(); guarda(); alSoltar?.(lista, true); b.textContent = 'Hoja nueva'; delete b.dataset.seguro; }
      else { b.dataset.seguro = 1; b.textContent = '¿Borrar todo?'; setTimeout(() => { b.textContent = 'Hoja nueva'; delete b.dataset.seguro; }, 3000); }
    }
  };
  return { rehace, svg: $('.papel>svg', caja), lista };
}

// Dibujos de cocina y plantas, y un cielo de estrellas estable para cada página
const dibujo = (k, c = '') => `<svg class="coc ${c}" viewBox="${COCINA[k].v}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${COCINA[k].t}"/></svg>`;
const ESTRELLA = 'M0-10L2.9-3.6 9.8-2.9 4.6 1.8 6.1 8.6 0 5.1-6.1 8.6-4.6 1.8-9.8-2.9-2.9-3.6Z', TONOS = ['#a3231d', '#4b5613', '#c98a5b', '#e3bd55', '#cfc8ba'];
const estrella = (c, giro = 0) => `<svg viewBox="-11 -11 22 22" aria-hidden="true"><path fill="${c}" transform="rotate(${giro})" d="${ESTRELLA}"/></svg>`;
// Destellos dibujados por Simoné: una hoja de 4 por 3. [columna, fila]
const DESTELLO = { rombo: [1, 0], oro: [2, 0], rayos: [3, 0], ocho: [1, 1], cinco: [2, 1], fugaz: [3, 1], verde: [0, 2], brote: [1, 2], chispa: [2, 2] };
const cielo = (n, semilla = 7) => {
  let s = semilla; const r = () => (s = s * 16807 % 2147483647) / 2147483647, K = ['oro', 'ocho', 'verde', 'rombo', 'cinco', 'chispa', 'rayos', 'brote']; r();
  return `<div class="cielo" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const k = K[i % 8], [x, y] = DESTELLO[k], w = k === 'verde' || k === 'chispa' ? 14 + r() * 8 : 24 + r() * 32; return `<i class="des" style="left:${(i % 2 ? 82 : 1) + r() * 15}%;top:${3 + r() * 86}%;width:${w}px;background-position:${x / 3 * 100}% ${y / 2 * 100}%"></i>`; }).join('')}</div>`;
};

// Zonas que se colorean con un toque o arrastrando
function zonas(caja, id, { alto, svg, nombre }) {
  const z = S.x[id] ||= {}; let color = COLORES[0][1], pinta = false;
  caja.innerHTML = `<div class="util">${COLORES.map(([n, c], i) => `<button class="col" data-c="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${!i}"></button>`).join('')}<span class="sep"></span><button class="chi" data-n>Quitar color</button></div><div class="papel zonas" style="aspect-ratio:1000/${alto}"><svg viewBox="0 0 1000 ${alto}" role="group" aria-label="${nombre}">${svg}</svg></div>`;
  const piezas = $$('[data-z]', caja), hoja = $('.zonas', caja);
  const pon = (p, c) => { if (c) z[p.dataset.z] = c; else delete z[p.dataset.z]; p.style.fill = c || ''; guarda(); };
  const cambia = p => pon(p, z[p.dataset.z] === color ? '' : color);
  piezas.forEach((p, i) => { p.style.fill = z[p.dataset.z] || ''; p.setAttribute('tabindex', 0); p.setAttribute('role', 'button'); p.setAttribute('aria-label', 'Zona ' + (i + 1)); });
  const toca = e => { const p = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-z]'); return p && hoja.contains(p) ? p : null; };
  hoja.onpointerdown = e => { const p = toca(e); if (!p) return; e.preventDefault(); pinta = true; cambia(p); };
  hoja.onpointermove = e => { const p = pinta && toca(e); if (p && z[p.dataset.z] !== color) pon(p, color); };
  hoja.onpointerup = hoja.onpointercancel = hoja.onpointerleave = () => { pinta = false; };
  hoja.onkeydown = e => { const p = e.target.closest('[data-z]'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); cambia(p); } };
  $('.util', caja).onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { color = b.dataset.c; $$('.col', caja).forEach(x => x.setAttribute('aria-pressed', x === b)); } else piezas.forEach(p => pon(p, ''));
  };
}
