// Los diez ejercicios creativos convertidos en mesas para pintar, mover y escribir.
const arco = r => `M${500 - r} 520A${r} ${r} 0 0 1 ${500 + r} 520`;
const azar = (a, b) => a + Math.floor(Math.random() * (b - a));

// Laberinto que siempre tiene salida. Devuelve las paredes que quedan en pie.
function laberinto(w = 10, h = 6) {
  const v = Array(w * h).fill(0), dcha = Array(w * h).fill(1), abajo = Array(w * h).fill(1), pila = [0]; v[0] = 1;
  while (pila.length) {
    const c = pila.at(-1), x = c % w, y = Math.floor(c / w), op = [[x > 0, c - 1], [x < w - 1, c + 1], [y > 0, c - w], [y < h - 1, c + w]].filter(o => o[0] && !v[o[1]]);
    if (!op.length) { pila.pop(); continue; }
    const n = op[azar(0, op.length)][1], m = Math.min(c, n); (Math.abs(c - n) === 1 ? dcha : abajo)[m] = 0; v[n] = 1; pila.push(n);
  }
  return { w, h, d: dcha.join(''), a: abajo.join('') };
}
function paredes(l) {
  const T = 90, X = 50, Y = 40; let p = `M${X} ${Y + T}V${Y + l.h * T}H${X + l.w * T}M${X} ${Y}H${X + l.w * T}V${Y + (l.h - 1) * T}`;
  for (let i = 0; i < l.w * l.h; i++) { const x = X + i % l.w * T, y = Y + Math.floor(i / l.w) * T; if (+l.d[i] && i % l.w < l.w - 1) p += `M${x + T} ${y}v${T}`; if (+l.a[i] && i < l.w * (l.h - 1)) p += `M${x} ${y + T}h${T}`; }
  return p;
}

const ACTIVIDADES = {
  manchas(caja) {
    caja.innerHTML = `<p class="guia">El pincel es grande y suave a propósito. Pasa una y otra vez: los colores se mezclan.</p><div class="z"></div>${campo('manchas-1', 'Si estas manchas hablaran, dirían')}`;
    papel($('.z', caja), 'manchas', { alto: 640, grueso: 90, alfa: .32, nombre: 'Papel para pintar manchas' });
  },

  retrato(caja) {
    caja.innerHTML = `<p class="guia">Empieza por la mirada. El óvalo es una guía muy suave y puedes salirte de ella.</p><div class="z"></div><button class="chi" id="guia" aria-pressed="true">Mostrar la guía</button>${campo('retrato-1', 'El gesto que más habla de mí hoy')}`;
    papel($('.z', caja), 'retrato', { alto: 860, grueso: 8, colores: [COLORES[7], ...COLORES.slice(0, 7)], encima: '<g id="oval" fill="none" stroke="#c98a5b" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"><ellipse cx="500" cy="400" rx="205" ry="270"/><path d="M440 660v70q-160 20-230 110M560 660v70q160 20 230 110M500 150v500M300 390h400"/></g>', nombre: 'Papel para tu autorretrato' });
    $('#guia', caja).onclick = e => { const g = $('#oval', caja), no = g.style.display !== 'none'; g.style.display = no ? 'none' : ''; e.target.setAttribute('aria-pressed', !no); };
  },

  arcoiris(caja) {
    caja.innerHTML = `<p class="guia">Escoge un color y toca cada franja. Este arcoíris no tiene que parecerse a ninguno.</p><div class="z"></div>
      <h3 class="sub">Las esferas</h3><p class="guia">Deja el dedo quieto sobre la mesa y la esfera crece. Suéltala cuando tenga el tamaño de lo que sientes. Tócala para quitarla.</p><div class="fila" id="tonos"></div><div class="papel esferas" style="aspect-ratio:1000/420" aria-label="Mesa para hacer esferas"><svg viewBox="0 0 1000 420"></svg></div><button class="chi" id="una" style="margin-top:10px">Hacer una esfera</button>${campo('arcoiris-1', 'La esfera más grande guarda')}`;
    zonas($('.z', caja), 'arcoiris', { alto: 560, nombre: 'Arcoíris para colorear', svg: [[440, 60], [380, 60], [320, 60], [260, 60], [200, 60], [140, 60]].map(([r, g], i) => `<path data-z="${i}" d="${arco(r)}L${500 + r - g + 4} 520A${r - g + 4} ${r - g + 4} 0 0 0 ${500 - r + g - 4} 520Z"/>`).join('') + '<path data-z="n1" d="M30 545q-30-60 40-70 20-60 80-30 70-10 60 60 30 40-20 40H60Z"/><path data-z="n2" d="M800 545q-40-20-10-50-10-60 60-60 60-40 90 30 60 10 40 60 0 20-30 20Z"/>' });
    const l = S.o.esferas ||= [], svg = $('.esferas svg', caja), mesa = $('.esferas', caja); let col = COLORES[2][1], hace = 0;
    const pinta = () => { svg.innerHTML = '<defs><radialGradient id="luz" cx=".35" cy=".3"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1d08" stop-opacity=".28"/></radialGradient></defs>' + l.map((e, i) => `<g data-e="${i}"><ellipse cx="${e.x}" cy="${e.y + e.r}" rx="${e.r * .8}" ry="${e.r * .16}" fill="#3a1d08" opacity=".16"/><circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="${e.c}"/><circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="url(#luz)"/></g>`).join(''); };
    $('#tonos', caja).innerHTML = COLORES.map(([n, c]) => `<button class="col" data-c="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${c === col}"></button>`).join('');
    $('#tonos', caja).onclick = e => { if (e.target.dataset.c) { col = e.target.dataset.c; $$('#tonos .col', caja).forEach(b => b.setAttribute('aria-pressed', b === e.target)); } };
    const fin = () => { clearInterval(hace); hace = 0; guarda(); };
    mesa.onpointerdown = e => {
      e.preventDefault(); if (hace) return; const g = e.target.closest('[data-e]'); if (g) { l.splice(+g.dataset.e, 1); pinta(); guarda(); return; } if (l.length > 23) return;
      const r = mesa.getBoundingClientRect(), n = { x: Math.round((e.clientX - r.left) / r.width * 1000), y: Math.round((e.clientY - r.top) / r.width * 1000), r: 22, c: col }; l.push(n); pinta(); mesa.setPointerCapture(e.pointerId);
      hace = setInterval(() => { if (!mesa.isConnected || n.r > 130) return fin(); n.r += 2; pinta(); }, 40);
    };
    mesa.onpointerup = mesa.onpointercancel = fin;
    $('#una', caja).onclick = () => { if (l.length < 24) l.push({ x: azar(100, 900), y: azar(100, 320), r: azar(30, 90), c: col }); pinta(); guarda(); }; pinta();
  },

  laberinto(caja) {
    let l = S.x.laberinto ||= laberinto();
    caja.innerHTML = `<p class="guia">Entra por la izquierda y busca la salida. Si te equivocas, cambia de color y vuelve a intentar: también así se aprende el camino.</p><div class="z"></div><p class="aviso" role="status"></p><button class="chi" id="otro">Otro laberinto</button>
      <h3 class="sub">Los caminos</h3><p class="guia">Piensa en esa situación. Pinta en otra hoja los caminos que tienes y ponles nombre.</p><div class="z2"></div><div class="cs">${['Un camino', 'Otro camino', 'El que no había visto'].map((n, i) => campo('laberinto-' + i, n)).join('')}</div>`;
    let p; const aviso = s => { $('.aviso', caja).textContent = s; };
    const pon = () => { p = papel($('.z', caja), 'laberinto', { alto: 620, grueso: 12, alPunto: (x, y) => { if (x > 860 && y > 490) aviso('Encontraste la salida. ¿Qué camino quieres pintar ahora?'); }, encima: `<path d="${paredes(l)}" fill="none" stroke="#4b5613" stroke-width="7" stroke-linecap="round"/>`, nombre: 'Laberinto para recorrer con el dedo' }); };
    pon(); $('#otro', caja).onclick = () => { l = S.x.laberinto = laberinto(); S.d.laberinto = []; guarda(); aviso(''); pon(); };
    papel($('.z2', caja), 'caminos', { alto: 460, grueso: 26, nombre: 'Papel para pintar los caminos' });
  },

  replica(caja) {
    const v = [['si', 'Sí, sigue siendo cierta'], ['parte', 'Solo en parte'], ['no', 'Ya no me sirve']];
    caja.innerHTML = `${campo('replica-1', 'La obra que escogí y quién la hizo')}<div class="z" style="margin-top:14px"></div>
      <h3 class="sub">La idea detrás de lo que sientes</h3>${campo('replica-2', 'Esa idea tan fuerte dice', 2)}${campo('replica-3', 'La heredé o la aprendí de')}<p class="pre">¿Tiene validez hoy?</p><div class="fila" id="vale">${v.map(([k, n]) => `<button class="chi" data-v="${k}">${n}</button>`).join('')}</div>${campo('replica-4', 'Una idea que sí me deja avanzar', 2)}`;
    papel($('.z', caja), 'replica', { alto: 640, grueso: 12, nombre: 'Papel para tu réplica' });
    const di = () => $$('[data-v]', caja).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.x.replica));
    $('#vale', caja).onclick = e => { if (e.target.dataset.v) { S.x.replica = e.target.dataset.v; guarda(); di(); } }; di();
  },

  patrones(caja) {
    const F = { cuadros: 'Cuadros', triangulos: 'Triángulos', rombos: 'Rombos' };
    const hace = f => { let s = ''; const T = 100; for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) { const a = x * T, b = y * T, k = y + '-' + x; s += f === 'cuadros' ? `<path data-z="${k}" d="M${a} ${b}h${T}v${T}h-${T}z"/>` : f === 'triangulos' ? `<path data-z="${k}a" d="M${a} ${b}h${T}l-${T} ${T}z"/><path data-z="${k}b" d="M${a + T} ${b}v${T}h-${T}z"/>` : `<path data-z="${k}" d="M${a} ${b}h${T}v${T}h-${T}z"/><path data-z="${k}r" d="M${a + 50} ${b + 6}l44 44-44 44-44-44z"/>`; } return s; };
    let f = S.x.patron || 'cuadros';
    caja.innerHTML = `<p class="guia">Toca un cuadro o arrastra el dedo para llenar varios. No hay que terminar.</p><div class="fila" id="formas">${Object.keys(F).map(k => `<button class="chi" data-f="${k}">${F[k]}</button>`).join('')}</div><div class="z"></div>${campo('patrones-1', 'Lo que pienso, ahora que solté la presión', 4)}`;
    const ver = () => { $$('[data-f]', caja).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); zonas($('.z', caja), 'patron-' + f, { alto: 600, svg: hace(f), nombre: 'Patrón para colorear' }); };
    $('#formas', caja).onclick = e => { if (e.target.dataset.f) { f = S.x.patron = e.target.dataset.f; guarda(); ver(); } }; ver();
  },

  espirales(caja) {
    const esp = (x, y, v, k) => { let p = ''; for (let i = 0; i <= v * 24; i++) { const a = i / 24 * 6.283, r = k * a; p += `${i ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(0)} ${(y + r * Math.sin(a)).toFixed(0)}`; } return p; };
    caja.innerHTML = `<p class="guia">Empieza en el centro y ve saliendo. Luego haz otra que empiece afuera y entre.</p><div class="z"></div>${campo('espirales-1', 'En qué siento que doy vueltas')}${campo('espirales-2', 'Qué pasaría si abro la espiral un poco')}`;
    papel($('.z', caja), 'espirales', { alto: 640, grueso: 14, encima: `<path d="${esp(330, 320, 4, 10)}" fill="none" stroke="#c98a5b" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="330" cy="320" r="9" fill="#b85a28"/>`, nombre: 'Papel para pintar espirales' });
  },

  flor(caja) {
    const pet = Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45} 500 400)" d="M500 330C400 270 410 90 500 50 590 90 600 270 500 330Z"/>`).join('');
    caja.innerHTML = `<p class="guia">Llena la flor con puntos. Un toque es un punto. Con cada uno, deja que una idea se acomode.</p><div class="z"></div><p class="aviso" role="status"></p><h3 class="sub">Las ideas que quedaron claras</h3><div class="cs">${[1, 2, 3].map(i => campo('flor-' + i, 'Idea ' + i)).join('')}</div>${campo('flor-4', 'El primer paso para hacerlas realidad')}`;
    const di = l => { $('.aviso', caja).textContent = l.length ? `${l.length} ${l.length === 1 ? 'punto' : 'puntos'}` : ''; };
    di(papel($('.z', caja), 'flor', { alto: 800, grueso: 20, alfa: .9, alSoltar: di, encima: `<g fill="none" stroke="#5c3a22" stroke-width="4">${pet}<circle cx="500" cy="400" r="66"/></g>`, nombre: 'Flor para llenar con puntos' }).lista);
  },

  olas(caja) {
    const ola = y => { let p = `M0 ${y}`; for (let x = 0; x < 1000; x += 200) p += `q50 -52 100 0t100 0`; return p; };
    const c = [[170, 120, 74], [400, 90, 44], [610, 140, 88], [850, 100, 58], [290, 210, 30], [760, 225, 34]];
    caja.innerHTML = `${campo('olas-1', 'El desafío que ocupa mi mente')}<div class="z" style="margin-top:14px"></div><h3 class="sub">Mientras pintabas, ¿qué apareció?</h3><div class="cs">${['Una solución', 'Otra, aunque parezca rara', 'A quién le puedo pedir ayuda'].map((n, i) => campo('olas-' + (i + 2), n)).join('')}</div>`;
    zonas($('.z', caja), 'olas', { alto: 640, nombre: 'Olas y círculos para colorear', svg: c.map(([x, y, r], i) => `<circle data-z="c${i}" cx="${x}" cy="${y}" r="${r}"/>${r > 40 ? `<circle data-z="d${i}" cx="${x}" cy="${y}" r="${r * .55}"/>` : ''}`).join('') + [0, 1, 2, 3, 4].map(i => `<path data-z="o${i}" d="${ola(310 + i * 70)}V650H0Z"/>`).join('') });
  },

  carta(caja) {
    const F = ['Gracias por ', 'Me perdono por ', 'Te felicito por ', 'Desde hoy me comprometo a '];
    const ver = () => {
      const s = S.x.sobre;
      if (s) {
        caja.innerHTML = `<div class="sobre">${acua('a-carta')}<p class="big">Tu carta está guardada desde el ${limpio(s)}.${S.t['carta-dia'] ? ' Pediste releerla el ' + fechaLarga(S.t['carta-dia']) + '.' : ''}</p><div class="fila junta"><button class="ll" id="abre">Abrir y releer</button><button class="ct" id="baja">Descargar mi carta</button></div></div>`; $('#baja', caja).onclick = descargaCarta;
        $('#abre', caja).onclick = () => { S.x.sobre = ''; escribe(); ver(); }; return;
      }
      caja.innerHTML = `<p class="guia">Si no sabes cómo empezar, toca una de estas frases.</p><div class="fila" id="frases">${F.map(f => `<button class="chi">${f.trim()}…</button>`).join('')}</div><div class="hoja-carta">${campo('carta-1', 'Para mí, con cariño', 13)}${campo('carta-2', 'Firma')}</div><label class="c" for="carta-dia">Quiero volver a leerla el<input type="date" id="carta-dia" data-t value="${limpio(S.t['carta-dia'])}"></label><div class="fila" style="margin-top:16px"><button class="ll" id="cierra">Guardar en el sobre</button><button class="ct" id="baja">Descargar mi carta</button></div><p class="aviso" role="status"></p>`; $('#baja', caja).onclick = descargaCarta;
      const a = $('#carta-1', caja);
      $('#frases', caja).onclick = e => { const i = $$('#frases button', caja).indexOf(e.target); if (i < 0) return; a.value += (a.value && !a.value.endsWith('\n') ? '\n' : '') + F[i]; S.t['carta-1'] = a.value; guarda(); a.focus(); a.setSelectionRange(a.value.length, a.value.length); };
      $('#cierra', caja).onclick = () => { S.x.sobre = hoyLargo(); escribe(); ver(); caja.scrollIntoView({ block: 'center' }); };
    }; ver();
  },
};

// La carta sale como imagen, escrita sobre el papel de la acuarela. Si el texto es largo, el papel crece por el centro.
async function lienzoCarta() {
  const im = new Image(); im.src = 'img/papel.webp'; await Promise.all([im.decode(), document.fonts.load('400 40px Lora'), document.fonts.load('italic 400 40px Lora')]).catch(() => {});
  const W = 1240, H0 = 1754, X = 150, L = 58, c = document.createElement('canvas'), g = c.getContext('2d'), letra = '400 38px Lora, Georgia, serif', l = []; g.font = letra;
  for (const r of (S.t['carta-1'] || '').split('\n')) { let s = ''; for (let p of r.split(' ')) { while (g.measureText(p).width > W - 2 * X) { let k = p.length; while (g.measureText(p.slice(0, k)).width > W - 2 * X) k--; if (s) l.push(s); l.push(p.slice(0, k)); s = ''; p = p.slice(k); } const t = s ? s + ' ' + p : p; if (g.measureText(t).width > W - 2 * X) { l.push(s); s = p; } else s = t; } l.push(s); }
  const H = Math.max(H0, 330 + l.length * L + 520), A = 740, B = 824, m = H0 - A - B; c.width = W; c.height = H;
  g.drawImage(im, 0, 0, W, A, 0, 0, W, A); g.drawImage(im, 0, A, W, m, 0, A, W, H - A - B); g.drawImage(im, 0, H0 - B, W, B, 0, H - B, W, B);
  g.fillStyle = '#3d2a18'; g.font = letra; g.textBaseline = 'alphabetic'; l.forEach((s, i) => g.fillText(s, X, 330 + i * L));
  const y = 330 + l.length * L + 70; g.font = 'italic 400 46px Lora, Georgia, serif'; g.fillText(S.t['carta-2'] || '', X, y, W - 2 * X); g.font = '400 28px Lora, Georgia, serif'; g.fillStyle = '#6d5640'; g.fillText(hoyLargo(), X, y + 56);
  g.textAlign = 'center'; g.font = 'italic 400 26px Lora, Georgia, serif'; g.fillText('Recetas de amor para el alma · Simoné', W / 2, H - 70); return c;
}
async function descargaCarta() {
  const a = $('#mesa .aviso'), di = s => { if (a?.isConnected) a.textContent = s; };
  if (!(S.t['carta-1'] || '').trim()) { di('Escribe primero tu carta y luego la descargas.'); return $('#carta-1')?.focus(); }
  bajaImagen(lienzoCarta, 'una-carta-para-mi.png', di, 'Tu carta quedó descargada.');
}
// Entrega una imagen a la persona: dentro de Claude con su permiso, en la web como descarga normal
async function bajaImagen(hace, filename, di = s => { const a = $('#pagina .aviso'); if (a) a.textContent = s; }, bien = 'Tu tarjeta quedó descargada.') {
  const b = await new Promise(async r => (await hace()).toBlob(r, 'image/png'));
  try { const d = await window.claude?.use?.('downloads'); if (d) { await d.save({ filename, data: b }); return di(bien); } } catch { return di('No se descargó. Puedes intentarlo otra vez.'); }
  const e = document.createElement('a'); e.href = URL.createObjectURL(b); e.download = filename; e.click(); setTimeout(() => URL.revokeObjectURL(e.href), 9000); di(bien);
}
// Tarjeta de regalo: la ciudad de noche arriba y las palabras de la persona abajo
const parte = (g, s, w) => { const l = []; for (const r of s.split('\n')) { let a = ''; for (let p of r.split(' ')) { while (g.measureText(p).width > w) { let k = p.length; while (g.measureText(p.slice(0, k)).width > w) k--; if (a) l.push(a); a = ''; l.push(p.slice(0, k)); p = p.slice(k); } const n = a ? a + ' ' + p : p; if (g.measureText(n).width > w) { l.push(a); a = p; } else a = n; } l.push(a); } return l; };
let turnoT = 0;
async function tarjeta(c) {
  const yo = ++turnoT, visible = c.isConnected, im = tarjeta.im ||= Object.assign(new Image(), { src: 'img/tarjeta.webp' }); await Promise.all([im.decode(), document.fonts.load('600 40px Lora'), document.fonts.load('italic 400 40px Lora'), document.fonts.load('400 40px Lora')]).catch(() => {}); if (visible && yo !== turnoT) return c;
  const g = c.getContext('2d'), W = c.width = 1200, H = c.height = 1500, v = k => (S.t['regalo-' + k] || '').trim(), F = 'Lora, Georgia, serif';
  g.fillStyle = '#faf1e0'; g.fillRect(0, 0, W, H); g.drawImage(im, 0, 0, W, 960); const d = g.createLinearGradient(0, 790, 0, 960); d.addColorStop(0, '#faf1e000'); d.addColorStop(1, '#faf1e0'); g.fillStyle = d; g.fillRect(0, 790, W, 171);
  g.textAlign = 'center'; g.fillStyle = '#a3471a'; g.font = `600 58px ${F}`; g.fillText(v('para') ? `Para ${v('para')}` : 'Para ti', W / 2, 1020, W - 160);
  g.fillStyle = '#3d2a18'; let t = 42, l; do { g.font = `italic 400 ${t}px ${F}`; l = parte(g, v('dice') || 'Te regalo una pausa para cocinar amor.', W - 220); t -= 2; } while (l.length * t * 1.4 > 260 && t > 22); const L = (t + 2) * 1.36; l.forEach((s, i) => g.fillText(s, W / 2, 1100 + i * L));
  if (v('de')) { g.font = `400 34px ${F}`; g.fillStyle = '#6d5640'; g.fillText(`Con cariño, ${v('de')}`, W / 2, 1394, W - 200); }
  g.font = `400 26px ${F}`; g.fillStyle = '#6d5640'; g.fillText('Recetas de amor para el alma · Simoné · www.experienciasimone.com', W / 2, 1454); return c;
}
