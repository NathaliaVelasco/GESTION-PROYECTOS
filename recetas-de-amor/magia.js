// Magia del recorrido: música original en dos capas y destellos que cambian con cada lugar.
// Si pista.js nombra un archivo en CANCION, suena esa canción completa en lugar de las dos capas.
const Musica = (() => {
  // cuánto suena la capa brillante (caja de música y kalimba) en cada lugar; la base acompaña siempre
  const BRILLO = { ciudad: .15, fachada: .7, cocina: 1, comedor: .85, mesa: .45, libro: .75, noche: .5 }, VUELTA = 32 * 4 * 60 / 112;
  let ac, sal, gb, lugar = 'ciudad', pide, baja = false, habla = false; const b = $('#b-musica'), quiere = () => HAY_MUSICA && S.musica !== false; b.hidden = !HAY_MUSICA;
  const di = () => { b.setAttribute('aria-pressed', quiere()); $('span', b).textContent = quiere() ? 'Silenciar' : 'Música'; b.setAttribute('aria-label', quiere() ? 'Silenciar la música' : 'Poner música'); };
  const nivel = (g, v, s = 2) => { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, s / 3); };
  const ajusta = () => { if (ac && sal) { nivel(sal, quiere() ? (habla ? .1 : baja ? .32 : .62) : 0, !quiere() ? .5 : habla ? .6 : 2.4); nivel(gb, BRILLO[lugar] ?? .6, 3); } };
  function suena() {
    if (!quiere() || document.hidden) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac ||= new A(); ac.resume?.();
    pide ||= Promise.all((CANCION ? [CANCION] : ['base.mp3', 'brillo.mp3']).map(n => fetch('son/' + n).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(x => ac.decodeAudioData(x)))).then(l => {
      sal = ac.createGain(); sal.gain.value = 0; sal.connect(ac.destination); gb = ac.createGain(); gb.gain.value = 0; gb.connect(sal); const t = ac.currentTime + .1;
      l.forEach((x, i) => { const s = ac.createBufferSource(); s.buffer = x; s.loop = true; if (!CANCION) { s.loopStart = .3; s.loopEnd = .3 + VUELTA; } s.connect(i ? gb : sal); s.start(t, .06); }); ajusta();
    }).catch(() => { pide = 0; }); ajusta();
  }
  // Los navegadores solo dejan sonar después del primer toque
  const primero = e => { if (e.target.closest?.('#b-musica')) return; suena(); }; for (const k of ['pointerup', 'keydown']) addEventListener(k, primero, { once: true });
  b.onclick = () => { S.musica = !(quiere() && ac); escribe(); di(); quiere() ? suena() : ajusta(); };
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : quiere() && ac.resume(); }); di();
  // toque de campanita para los ingredientes, en la misma tonalidad
  const nota = i => { if (!ac || !quiere() || ac.state !== 'running') return; const f = [523.25, 587.33, 698.46, 783.99, 880, 1046.5][i % 6], t = ac.currentTime; [[1, .1], [3.01, .025]].forEach(([k, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.8 / k); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 2); }); };
  return { lugar: l => { lugar = l; ajusta(); }, ventana: v => { baja = v; ajusta(); }, voz: v => { habla = v; ajusta(); }, nota, estado: () => ({ on: quiere(), corre: ac?.state, lista: !!sal, vol: sal?.gain.value, brillo: gb?.gain.value }) };
})();

const Magia = (() => {
  const hoja = Object.assign(new Image(), { src: 'img/destellos.webp' }), DEST = ['oro', 'ocho', 'verde', 'rombo', 'oro', 'cinco'].map(k => DESTELLO[k]);
  const c = $('#magia'), g = c.getContext('2d'), P = [], TIPOS = { ciudad: ['e'], fachada: ['p', 'p', 'e'], cocina: ['e', 'c', 'e'], comedor: ['e', 'm', 'c'], mesa: ['l', 'e', 'p'], libro: ['e', 'c', 'e'], noche: ['e'] };
  let lugar = 'ciudad', W = 0, H = 0, d = 1, ult = 0, va = 0, ventana = false;
  const mide = () => { d = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const nace = (x, y, k, o = {}) => { if (P.length > 110) return; P.push({ x, y, k, vx: rnd(-8, 8), vy: k === 'p' || k === 'l' ? rnd(14, 30) : rnd(-22, -8), s: rnd(5, 11), a: rnd(0, 6), w: rnd(-.9, .9), t: 0, T: rnd(3, 6), ...o }); };
  const forma = {
    e(s, p) { p.i ??= DEST[Math.random() * DEST.length | 0]; if (hoja.complete && hoja.naturalWidth) g.drawImage(hoja, p.i[0] * 200, p.i[1] * 200, 200, 200, -s * 1.5, -s * 1.5, s * 3, s * 3); },
    c(s) { g.beginPath(); g.moveTo(0, s * .8); g.bezierCurveTo(-s * 1.3, -s * .1, -s * .7, -s * 1.1, 0, -s * .35); g.bezierCurveTo(s * .7, -s * 1.1, s * 1.3, -s * .1, 0, s * .8); g.fillStyle = '#e08a7a'; g.fill(); g.strokeStyle = '#8a3b2c'; g.lineWidth = .8; g.stroke(); },
    p(s) { g.beginPath(); g.ellipse(0, 0, s, s * .55, 0, 0, 7); g.fillStyle = '#eba493'; g.fill(); g.strokeStyle = '#a5594a'; g.lineWidth = .6; g.stroke(); },
    l(s) { g.beginPath(); g.ellipse(0, 0, s * .75, s * .4, 0, 0, 7); g.fillStyle = '#a89bc4'; g.fill(); g.strokeStyle = '#6a5c88'; g.lineWidth = .6; g.stroke(); },
    m(s) { g.beginPath(); g.ellipse(-s * .4, s * .6, s * .42, s * .3, -.4, 0, 7); g.fillStyle = '#5c3a22'; g.fill(); g.beginPath(); g.moveTo(-s * .03, s * .55); g.lineTo(-s * .03, -s); g.quadraticCurveTo(s * .3, -s * .4, s * .7, -s * .3); g.strokeStyle = '#5c3a22'; g.lineWidth = 1.5; g.stroke(); },
  };
  function pinta(h) {
    va = 0; const dt = Math.min(.05, (h - ult) / 1000 || 0); ult = h; const L = TIPOS[lugar] || ['e'];
    if (Math.random() < dt * (W < 700 ? 1.6 : 3)) { const k = L[Math.floor(Math.random() * L.length)], cae = k === 'p' || k === 'l'; nace(rnd(0, W), cae ? rnd(-10, H * .5) : rnd(H * .2, H), k); }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    for (let i = P.length; i--;) { const p = P[i]; p.t += dt; if (p.t > p.T) { P.splice(i, 1); continue; } p.x += (p.vx + Math.sin(p.t * 1.6 + p.a) * 10) * dt; p.y += p.vy * dt; const q = p.t / p.T, br = p.k === 'e' ? .55 + .45 * Math.sin(p.t * 4 + p.a) : 1; g.save(); g.globalAlpha = Math.min(1, q * 6, (1 - q) * 2.5) * br; g.translate(p.x, p.y); g.rotate(p.k === 'm' || p.k === 'c' ? Math.sin(p.t + p.a) * .25 : p.k === 'e' ? 0 : p.a + p.t * p.w); forma[p.k](p.s, p); g.restore(); }
    sigue();
  }
  const vive = () => !calma.matches && !document.hidden && !ventana, sigue = () => { if (vive() && !va) va = requestAnimationFrame(pinta); };
  // rastro suave detrás del dedo o del cursor, y una lluvia corta al tocar un objeto
  let ux = 0, uy = 0; $('#mapa').addEventListener('pointermove', e => { if (!vive()) return; const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (Math.hypot(x - ux, y - uy) > 34) { ux = x; uy = y; nace(x + rnd(-6, 6), y + rnd(-6, 6), 'e', { s: rnd(3, 7), T: rnd(.7, 1.3), vy: rnd(6, 26) }); } }, { passive: true });
  const estalla = (x, y, n = 14) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28; nace(x, y, i % 3 ? 'e' : 'c', { vx: Math.cos(a) * rnd(40, 90), vy: Math.sin(a) * rnd(40, 90), s: rnd(4, 9), T: rnd(.8, 1.5) }); } };
  new ResizeObserver(mide).observe(c); document.addEventListener('visibilitychange', sigue); calma.addEventListener?.('change', () => { g.clearRect(0, 0, W, H); sigue(); }); mide(); sigue();
  return { lugar: l => { lugar = l; }, ventana: v => { ventana = v; if (!v) { ult = performance.now(); sigue(); } }, estalla, rastro: (x, y) => { if (vive() && Math.random() < .3) nace(x, y, 'e', { s: rnd(3, 8), vx: rnd(-30, 0), T: rnd(1, 2) }); }, vivas: () => P.length };
})();

// Si un dibujo no carga por la conexión, se vuelve a pedir hasta tres veces
document.addEventListener('error', e => { const i = e.target; if (i.tagName !== 'IMG' || /^data:/.test(i.src)) return; const n = +(i.dataset.otra || 0); if (n < 3) { i.dataset.otra = n + 1; setTimeout(() => { i.src = i.src.split('?')[0] + '?otra=' + (n + 1); }, 1200 * (n + 1)); } }, true);
// Los dibujos de las primeras ventanas se traen antes de abrirlas
addEventListener('load', () => setTimeout(() => ['maleta', 'frasco-gracias', 'mente-corazon'].forEach(n => { new Image().src = `img/${n}.webp`; }), 2500));
