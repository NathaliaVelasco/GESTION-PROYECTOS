// El viaje: siete lugares ilustrados que se recorren bajando. Cada objeto abre su ventana.
// Lugar: id, nombre, frase del libro, alto del tramo y objetos [página, rótulo, x, y, ancho, alto, clase] en % de la imagen.
const LUGARES = [
  { id: 'ciudad', nombre: 'La ciudad', frase: 'Vivimos en un mundo inmerso en un afán constante.', tramo: 2.6, cielo: .3, puntos: [
    ['oportunidad', 'Cada día es una oportunidad', 46, 76, 13, 13], ['maleta', 'Asume el riesgo de vivir', 64.5, 87.5, 13, 9], ['compartir', 'Escucha tu cuerpo', 75.5, 72.6, 7, 12, 'alto']] },
  { id: 'fachada', nombre: 'La tienda', frase: 'A partir de este momento te invitamos a cocinar amor.', paso: 2, tramo: 1.9, puntos: [
    ['metas', 'Antes de continuar', 15.5, 65, 11, 17], ['hoy', '¿Cómo llegas hoy?', 50, 62, 14, 22, 'primero'], ['cocinar', 'A cocinar amor', 85, 70, 11, 18]] },
  { id: 'comedor', nombre: 'El comedor', frase: 'Todos estamos en la capacidad de crear a partir de lo que sentimos.', tramo: 2, puntos: [
    ['comencemos', '¡Comencemos!', 13, 61, 14, 22, 'primero'], ['manchas', 'Manchas de color', 75, 56, 8, 14], ['replica', 'La obra que te gusta', 24, 84, 10, 16], ['olas', 'Olas y círculos', 26, 47, 10, 10], ['patrones', 'Patrones para soltar', 34, 40, 9, 8], ['laberinto', 'El laberinto y los caminos', 67, 38, 11, 25],
    ['arcoiris', 'Un gran arcoíris', 71, 15, 16, 6], ['retrato', 'Tu autorretrato', 87, 41, 15, 24], ['espirales', 'Espirales', 56, 73, 7, 9], ['flor', 'La flor de puntos', 84, 64, 6, 11]] },
  { id: 'cocina', nombre: 'La cocina', frase: 'Reconoce tus emociones, valóralas, gobiérnalas.', tramo: 2.4, puntos: [
    ['conozcamos', 'Conozcamos nuestras emociones', 68, 57, 16, 15], ['r-olla', '', 30, 51, 9, 13], ['r-tetera', '', 84, 65, 10, 11], ['r-vela', '', 86.5, 42, 6, 9], ['r-frasco', '', 34, 68, 8, 15]] },
  { id: 'mesa', nombre: 'La mesa', frase: 'Una taza, un aroma, una carta. Escoge uno y regálate unos minutos.', tramo: 2.1, puntos: [
    ['carta', 'Una carta para ti', 60, 71, 17, 20], ['r-taza', '', 52, 55, 11, 11], ['r-panuelo', '', 28, 65, 12, 11], ['r-pies', '', 20, 57, 13, 12], ['r-ramo', '', 13, 71, 13, 13], ['jardin', 'El jardín de los aromas', 73, 20, 21, 26]] },
  { id: 'libro', nombre: 'El recetario', frase: '¿Qué deseas transformar o mejorar?', tramo: 1.5, puntos: [
    ['receta', 'Mi receta', 66, 34, 24, 20], ['propositos', '¿Cuáles son tus propósitos?', 60, 69, 8, 16], ['calendario', 'Programador', 33, 50, 28, 24], ['notas', 'Notas', 33, 74, 22, 20]] },
  { id: 'noche', nombre: 'La ciudad de noche', frase: 'Cae la noche. Lo que cocinaste se queda contigo y también se comparte.', tramo: 1.6, puntos: [
    ['montana', 'Cuatro reglas para la montaña', 65, 30, 10, 20], ['cierre', 'Experiencias que perduran', 19, 47.5, 19, 15], ['regalar', 'Regala esta experiencia', 84.4, 45.5, 13, 11]] },
];

const Mapa = (() => {
  const viaje = $('#viaje'), pista = $('#pista'), tab = $('#escena'), ruta = $('#ruta'), M = .055, R = 4 / 3;
  const tope = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = t => t * t * (3 - 2 * t), va = (a, b, t) => a + (b - a) * t;
  // en pantallas anchas estas escenas se ven completas de una vez, así que su tramo es más corto
  const COMPLETAS = ['comedor', 'cocina', 'mesa', 'libro']; LUGARES.forEach(l => { l.largo = l.tramo; });
  let FIN = 0, ancha; const reparte = () => { let y = 0; LUGARES.forEach((l, i) => { l.tramo = ancha && COMPLETAS.includes(l.id) ? 1.3 : l.largo; if (i) y += l.paso ||= .7; l.a = y; l.b = y += l.tramo; }); FIN = y; }; reparte();
  let W = 1, H = 1, ahora = -1, pide = 0, llegada = calma.matches ? 1 : 0;

  tab.innerHTML = LUGARES.map((l, i) => `<section class="lugar" id="l-${l.id}" aria-label="${l.nombre}"><div class="capa"><img src="img/${l.id === 'noche' ? 'n-noche' : l.id}.webp" alt="" ${i > 1 ? 'loading="lazy"' : ''} draggable="false">${l.id === 'fachada' ? '<div class="puerta" aria-hidden="true"><i class="dentro"></i><i class="hoja iz"></i><i class="hoja de"></i></div>' : ''}${l.id === 'cocina' ? '<i class="vapor" style="left:19.5%;top:46%"></i><i class="vapor" style="left:31%;top:44%"></i>' : ''}${l.id === 'mesa' ? '<i class="vapor" style="left:52%;top:50%"></i>' : ''}${l.puntos.map(p => { const t = p[1] || PAGINAS.find(q => q[0] === p[0])[1]; return `<button class="punto ${p[6] || ''}" data-ir="${p[0]}" style="left:${p[2] - p[4] / 2}%;top:${p[3] - p[5] / 2}%;width:${p[4]}%;height:${p[5]}%"><span><i></i><b>${t}</b></span></button>`; }).join('')}</div>${l.id === 'noche' ? '<div class="calle-n" aria-hidden="true"></div><div id="vuelve" aria-hidden="true"><i class="luz"></i><img src="img/carro.webp" alt="">' + PLACA + '<i class="rin"></i><i class="rin"></i></div>' : ''}</section>`).join('')
    + `<div id="puesto" aria-hidden="true"><i></i><img src="img/f-puesto.webp" alt=""></div><div id="calle" aria-hidden="true"></div><div id="carro" aria-hidden="true"><i class="luz"></i><img src="img/carro.webp" alt="">${PLACA}<i class="rin"></i><i class="rin"></i></div><img id="esquina" src="img/nathalia-esquina.webp" alt="Nathalia Velasco, directora de Simoné, sentada en la esquina de la ciudad" width="760" height="1067">
    <div id="titulo"><h1>Recetas de amor <span>para el alma</span></h1><p class="firma">Un libro de Simoné para pintar, escribir y hacer una pausa</p></div><button id="estrella" data-ir="nombre"><span><img class="aro" src="img/aro.webp" alt=""><img class="cinco" src="img/estrella-nombre.webp" alt=""></span><b>Escribe tu nombre</b></button><p id="frase" aria-live="polite"></p>`;
  ruta.innerHTML = `<i class="via"></i><i class="via hecha"></i>${LUGARES.map((l, i) => `<button data-l="${i}" style="left:${i / (LUGARES.length - 1) * 100}%"><i></i><span>${l.nombre}</span></button>`).join('')}<img src="img/carro.webp" alt="" id="carrito">`;
  // los objetos de la ciudad y de la tienda van delante del carro, para que nunca los tape
  const sobre = crea('<div id="sobre" class="encima-t"><div class="capa"></div></div>'), sobreCapa = sobre.firstElementChild; sobreCapa.append(...$$('#l-ciudad .punto', tab)); tab.append(sobre);
  const sobreT = crea('<div class="encima-t"><div class="capa"></div></div>'), sobreTC = sobreT.firstElementChild; sobreTC.append(...$$('#l-fachada .punto', tab)); tab.append(sobreT);
  const lug = $$('.lugar', tab), capas = lug.map(l => $('.capa', l)), carro = $('#carro'), calle = $('#calle'), rines = $$('.rin', carro), hojas = $$('.hoja', tab), frase = $('#frase'), titulo = $('#titulo'), astro = $('#estrella'), esquina = $('#esquina'), puesto = $('#puesto'), bot = $$('button', ruta);

  function mide() {
    const p = viaje.scrollTop / H; W = viaje.clientWidth; H = viaje.clientHeight; if (!H) return;
    const era = ancha, en = ahora; ancha = W / H >= 1.1; if (era !== ancha) reparte();
    pista.style.height = (FIN + 1) * H + 'px'; if (Number.isFinite(p)) viaje.scrollTop = (era !== ancha && en > 0 ? LUGARES[en].a + .02 : p) * H; pinta();
  }
  // Cámara: en pantallas altas pasea de izquierda a derecha, en las anchas baja un poco. Nunca muestra el borde de la acuarela.
  function camara(l, t) {
    const t0 = t, alto = W / H < 1.1, util = 1 - 2 * M; if (l.cielo) t = alto ? tope((t - .5) / .5) : tope(t * 1.3); const cab = l.cielo || l.id === 'noche' || l.id === 'fachada' ? 0 : 64; let w = Math.max(W, (H - cab) * R) / util, x = alto ? va(0, 1, suave(tope(t * 1.12 - .06))) : .5, y = alto ? .55 : va(.12, .92, suave(tope(t * 1.1 - .05))), z = 1;
   
    if (l.id === 'fachada') { const e = suave(tope((t - .42) / .58)); if (alto) x = t < .26 ? suave(t / .26) : va(1, .5, suave(tope((t - .26) / .18))); const w0 = w; if (!alto) w = (H - 84) / .82 * R; z = va(1, (W / H > 1 ? 4.6 : 3.2) * w0 / w, e * e); y = va(y, .62, e); }
    if (!alto && COMPLETAS.includes(l.id)) { w = Math.min((H - 84) / .9 * R, W / .94); return { w, z: 1, x: (W - w) / 2, y: 84 + (H - 84 - w / R) / 2 }; } // la escena completa, bajo la barra
    if (l.id === 'libro') z = 1; const h = w / R, W2 = w * z, H2 = h * z;
    let cx = va(M * W2 + W / 2, (1 - M) * W2 - W / 2, x), cy = va(M * H2 + H / 2 - cab, (1 - M) * H2 - H / 2, y);
    if (H2 * util < H - cab) cy = H2 / 2 - cab / 2; if (l.id === 'fachada' && !alto) { cx = W2 / 2; cy = .545 * H2 - 42; } // la tienda completa, bajo la barra
    if (l.id === 'fachada' && z > 1) { const e = tope((z - 1) / 1.4); cx = va(cx, .5015 * W2, e); cy = va(cy, .62 * H2, e); }
    if (l.cielo) cy -= H * l.cielo * (1 - suave(tope(t0 * 2.6)));
    return { w, z, x: W / 2 - cx, y: H / 2 - cy };
  }
  const HUECO = () => W < 700 ? 2.15 : 1.75;
  let va01 = 0, meta = 0, ruedaCarro = 0, hc = 0;
  function mueve() {
    const cw = carro.offsetWidth, k = va01, x = k > 1 ? va(-cw - 20, W + 40, k - 1) : va(va(-cw - 20, W < 700 ? W * .015 : W * .08, llegada), W + 40, k * k * (1.6 - .6 * k)), ve = k < 1 || (k > 1 && k < 2);
    carro.style.visibility = ve ? 'visible' : 'hidden'; carro.style.transform = `translate3d(${x}px,${calma.matches ? 0 : Math.sin(x / 26) * 1.6}px,0)`;
    if (ve && x > -cw * .5) Magia.rastro(x + cw * .1, H * .9 - Math.random() * cw * .4); rines.forEach(r => { r.style.transform = `rotate(${x / (cw * .078)}rad)`; });
    if (Math.abs(meta - va01) > .0005 && !ruedaCarro) { ruedaCarro = requestAnimationFrame(h => sigueCarro(h)); }
  }
  // tarda al menos unos siete segundos en cruzar la pantalla, aunque se baje de golpe
  function sigueCarro(h) { ruedaCarro = 0; const dt = hc ? Math.min(.05, (h - hc) / 1000) : .016, d = meta - va01, tk = Math.min(Math.abs(d), Math.max(.004, Math.min(.145, Math.abs(d) * 1.8)) * dt * (d < 0 ? 3 : 1)); hc = h; va01 += Math.sign(d) * tk; if (Math.abs(meta - va01) <= .0005) { va01 = meta; hc = 0; } mueve(); }
  function pinta() {
    pide = 0; const p = viaje.scrollTop / H, hueco = HUECO(); let cual = 0;
    LUGARES.forEach((l, i) => {
      const antes = i && LUGARES[i - 1], ent = antes ? tope((p - antes.b) / l.paso) : 1, sig = LUGARES[i + 1], sal = sig ? tope((p - l.b) / sig.paso) : 0, ve = ent > 0 && sal < 1, c = capas[i], s = lug[i];
      s.style.visibility = ve ? 'visible' : 'hidden'; if (!ve) return; if (ent >= .5) cual = i;
      const t = (p - l.a) / l.tramo, k = camara(l, tope(t)); c.style.width = k.w + 'px'; c.style.setProperty('--q', 1 / k.z);
      // de la ciudad a la tienda se viaja de lado; hacia adentro una escena se disuelve en la otra
      const lado = i === 1 && ent < 1 ? (1 - suave(ent)) * W * hueco : i ? 0 : -suave(sal) * W * hueco;
      s.style.transform = lado ? `translate3d(${lado}px,0,0)` : ''; c.style.transform = `translate3d(${k.x}px,${k.y}px,0) scale(${k.z})`; s.style.opacity = i > 1 ? suave(ent) : 1; s.classList.toggle('lista', ent > .85 && sal < .15 && !(l.id === 'fachada' && k.z > 1.25));
      if (l.id === 'fachada') { const e = suave(tope((t - .34) / .42)) * 104; hojas[0].style.transform = `rotateY(${-e}deg)`; hojas[1].style.transform = `rotateY(${e}deg)`; }
    });
    const en = tope((p - LUGARES[0].b) / LUGARES[1].paso); puesto.style.visibility = en > 0 && en < 1 ? 'visible' : 'hidden'; puesto.style.width = W * (hueco - 1 + .24) + 'px'; puesto.style.transform = `translate3d(${W * hueco * (1 - suave(en)) - W * (hueco - 1) - W * .12}px,0,0)`;
    const sube = tope(p / (LUGARES[0].b * .6)); const baja = tope((sube - .45) / .5); calle.style.transform = `translateY(${baja * 105}%)`; for (const k of ['width', 'transform']) sobreCapa.style[k] = capas[0].style[k]; sobre.style.transform = lug[0].style.transform; for (const k of ['width', 'transform']) sobreTC.style[k] = capas[1].style[k]; sobreT.style.transform = lug[1].style.transform; sobreT.classList.toggle('lista', lug[1].classList.contains('lista') && lug[1].style.visibility !== 'hidden'); sobre.classList.toggle('lista', baja > .7 && lug[0].classList.contains('lista') && lug[0].style.visibility !== 'hidden'); esquina.style.transform = `translateY(${baja * 115}%)`; esquina.style.visibility = baja < 1 ? 'visible' : 'hidden'; titulo.style.opacity = 1 - tope(p / .45); titulo.style.visibility = p < .45 ? 'visible' : 'hidden'; astro.style.opacity = titulo.style.opacity; astro.style.visibility = titulo.style.visibility;
    // el carro persigue al dedo sin correr: 0 a 1 sale de la ciudad, 1 a 2 cruza camino de la tienda
    meta = p > LUGARES[0].b - .1 ? 1 + tope((p - LUGARES[0].b + .1) / (LUGARES[1].paso + .1)) : tope((p - .15) / (LUGARES[0].b * .62)); if (cual > 1 || calma.matches) va01 = meta; carro.style.opacity = 1 - tope((p - LUGARES[1].a - LUGARES[1].tramo * .4) / .2); mueve();
    const f = (p - LUGARES[cual].a) / LUGARES[cual].largo; frase.style.opacity = cual ? 1 - tope((f - .14) / .12) : tope((p - .5) / .2) * (1 - tope((f - .8) / .15));
    if (cual !== ahora) { ahora = cual; document.body.dataset.lugar = LUGARES[cual].id; $('.lugar-n').textContent = LUGARES[cual].nombre.replace('La ciudad de noche', 'De noche'); frase.innerHTML = `<small>Parada ${cual + 1} de ${LUGARES.length}</small>${LUGARES[cual].frase}`; if (S.x.bienvenida && S.x.parada !== cual) { S.x.parada = cual; guarda(); } bot.forEach((b, i) => i === cual ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); Musica.lugar(LUGARES[cual].id); Magia.lugar(LUGARES[cual].id); if (typeof Libro === 'object') RayosX.pinta(); }
    const q = avance(p); $('#carrito').style.left = q + '%'; $('.hecha', ruta).style.width = q + '%';
  }
  const avance = p => { let i = LUGARES.findIndex(l => p <= l.b); if (i < 0) i = LUGARES.length - 1; const e = i && p < LUGARES[i].a ? i - 1 + tope((p - LUGARES[i - 1].b) / LUGARES[i].paso) : i; return e / (LUGARES.length - 1) * 100; };
  const lleva = (p, ya) => viaje.scrollTo({ top: p * H, behavior: ya || calma.matches ? 'auto' : 'smooth' });
  const brilla = () => { const m = S.o.receta || []; $$('.punto', tab).forEach(b => b.classList.toggle('mio', !S.hechas[b.dataset.ir] && (m.includes(b.dataset.ir) || (m.includes('rituales') && b.dataset.ir === 'r-vela')))); };
  // dónde queda a la vista un lugar o un objeto
  const llega = i => LUGARES[i].a + (i ? .02 : 0);
  function muestra(id, ya) { if (id === 'nombre') return lleva(0, ya); const i = LUGARES.findIndex(l => l.puntos.some(p => p[0] === id)); if (i < 0) return; const l = LUGARES[i], q = l.puntos.find(p => p[0] === id); let t = l.id === 'fachada' ? (W / H < 1.1 ? (q[2] > 60 ? .24 : q[2] > 40 ? .13 : .03) : .2) : W / H < 1.1 ? tope((q[2] - 15) / 70, .04, .96) : tope((q[3] - 15) / 70, .04, .96); lleva(l.a + (i ? t : Math.max(.5 + t / 2, .64)) * l.tramo, ya); }

  viaje.addEventListener('scroll', () => { pide ||= requestAnimationFrame(pinta); }, { passive: true });
  new ResizeObserver(mide).observe(viaje);
  ruta.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { para(); lleva(llega(+b.dataset.l)); } });
  tab.addEventListener('focusin', e => { const b = e.target.closest('.punto'); if (b && b.matches(':focus-visible')) muestra(b.dataset.ir); });

  // Viaje sin manos
  const bv = $('#b-viaja'); let rueda = 0, ult = 0, y = 0;
  const para = () => { cancelAnimationFrame(rueda); rueda = 0; $('span', bv).textContent = 'Viajar'; bv.setAttribute('aria-pressed', false); };
  const anda = h => { y += Math.min(50, h - ult) / 1000 * H * .22; ult = h; viaje.scrollTop = y; if (y >= FIN * H) return para(); rueda = requestAnimationFrame(anda); };
  bv.onclick = () => { if (rueda) return para(); y = viaje.scrollTop >= FIN * H - 5 ? 0 : viaje.scrollTop; ult = performance.now(); $('span', bv).textContent = 'Parar'; bv.setAttribute('aria-pressed', true); rueda = requestAnimationFrame(anda); };
  for (const k of ['wheel', 'touchstart', 'pointerdown']) viaje.addEventListener(k, () => rueda && para(), { passive: true });

  mide(); brilla();
  if (!llegada) { let t0 = 0; const entra = h => { t0 ||= h; const t = tope((h - t0) / 6000); llegada = 1 - (1 - t) ** 2.2; mueve(); if (t < 1) requestAnimationFrame(entra); }; requestAnimationFrame(entra); }
  // la estrella baja del cielo y deja el nombre en la puerta
  function estrena() {
    const fin = () => { const r = $('.placa text', carro).getBoundingClientRect(), m = $('#mapa').getBoundingClientRect(); Magia.estalla(r.x + r.width / 2 - m.x, r.y + r.height / 2 - m.y, 16); };
    if (calma.matches) return; const a = $('.cinco', astro).getBoundingClientRect(), t = $('.placa text', carro), b = t.getBoundingClientRect(), v = crea('<img class="vuelo" src="img/estrella-nombre.webp" alt="">'), dx = b.x + b.width / 2 - a.x - a.width / 2, dy = b.y - a.y - a.height / 2;
    Object.assign(v.style, { left: a.x + 'px', top: a.y + 'px', width: a.width + 'px' }); document.body.append(v); t.style.opacity = 0;
    v.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .15}px) rotate(200deg) scale(.9)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) rotate(400deg) scale(.3)` }], { duration: 1500, easing: 'ease-in-out' }).onfinish = () => { v.remove(); t.style.opacity = 1; fin(); };
  }
  return { estrena, brilla, va: i => lleva(llega(i), true), sigue: () => LUGARES[ahora + 1] && lleva(llega(ahora + 1)), muestra, para, pinta, paso: d => { const p = viaje.scrollTop / H; let i = ahora + d; if (d < 0 && p > LUGARES[ahora].a + .1) i = ahora; if (LUGARES[i]) lleva(llega(i)); }, lugar: () => LUGARES[Math.max(0, ahora)].nombre, hay: () => ahora < LUGARES.length - 1, inicio: () => { para(); lleva(0); } };
})();
vallas(); placas(); Libro.luz(); Libro.abre(); S.x.parada = PARADA; Carta.inicia(); Senales.mira();
