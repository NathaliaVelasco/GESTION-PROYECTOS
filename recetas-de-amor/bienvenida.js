// La carta que se lee antes de viajar: explica que el libro se hace poco a poco, una parada por semana.
// Se abre sola la primera vez y queda en el Índice para volver a leerla.
const SEMANAS = ['Lee, agradece y suelta algo que vienes cargando.', 'Escoge el ingrediente que necesitas hoy.', 'Haz un ejercicio al día: pinta, dibuja o escribe.', 'Reconoce tus emociones y regálate un ritual.', 'Escríbete una carta y prepara una pausa.', 'Lee tu receta y anota tus propósitos.', 'Cierra el viaje y compártelo con alguien.'];
const DEDO = matchMedia('(pointer:coarse)').matches;
const PARADA = S.x.parada; // se lee antes de que el mapa arranque
const Carta = (() => {
  const d = $('#bienvenida');
  // La carta leída por Nani (ElevenLabs). Una grabación para celular y otra para computador, porque cambian las instrucciones.
  const VOZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>', PARA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
  let voz;
  const rotulo = t => { const b = $('#oye', d); if (b) b.innerHTML = t; };
  function calla() { if (voz) { voz.pause(); voz = null; Musica.voz(false); } rotulo(VOZ + 'Escuchar la carta'); }
  function lee() {
    if (voz) return calla();
    const a = voz = new Audio(`son/carta-${DEDO ? 'celular' : 'computador'}.mp3`); a.onended = calla; Musica.voz(true); rotulo(PARA + 'Detener la lectura');
    const falla = () => { if (voz === a) { calla(); rotulo('No se pudo escuchar. Toca para intentar de nuevo'); } }; a.onerror = falla; a.play().catch(falla);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && voz) calla(); });
  function abre() {
    const n = (S.t.nombre || '').trim(), i = S.x.bienvenida ? S.x.parada || 0 : 0;
    d.innerHTML = `<div class="sobre-b" aria-hidden="true"><i></i><b></b></div><div class="marco-b"><div class="carta-b"><div class="saluda"><img src="img/nathalia-taza.webp" alt="Nathalia Velasco, directora de Simoné, con una taza en las manos" width="440" height="440"><div><p class="paso">Una carta antes de viajar</p><h2 id="bien-t" tabindex="-1">${n ? `Hola, ${limpio(n)}` : 'Hola, qué bueno que llegaste'}</h2></div></div>
      <button class="ct" id="oye"></button>
      <p class="big"><strong>Este viaje se hace poco a poco.</strong> No tienes que terminarlo en un día. Son siete paradas y puedes dedicarle una semana a cada una.</p>
      <ol class="pasos-b"><li><b>Avanza</b><span>${DEDO ? 'Desliza el dedo hacia arriba y el camino avanza' : 'Baja con la rueda del ratón y el camino avanza'}. También puedes tocar el botón que está abajo.</span></li><li><b>Toca un círculo</b><span>Se abre algo para leer, pintar o escribir. Escoge uno por día; no hace falta hacerlos todos.</span></li><li><b>Vuelve cuando quieras</b><span>Lo que haces queda guardado en este ${DEDO ? 'celular' : 'computador'}. Al volver a entrar, sigues en la parada donde ibas.</span></li></ol>
      <h3>Tus siete semanas</h3><ol class="semanas">${LUGARES.map((l, k) => `<li${k === i ? ' class="va"' : ''}><small>Semana ${k + 1}</small><b>${l.nombre}</b><span>${SEMANAS[k]}</span></li>`).join('')}</ol>
      <p>Si una semana no puedes, no pasa nada. El camino te espera.</p><p class="firma-b">Con cariño,<b>Nathalia</b></p><p class="chica">Esta carta queda en el Índice, por si quieres volver a leerla.</p></div><div class="pie-b"><button class="ll" data-x>${S.x.bienvenida ? 'Seguir el viaje' : 'Empezar el viaje'}</button></div></div>`;
    calla(); $('#oye', d).onclick = lee; d.showModal(); $('#bien-t').focus({ preventScroll: true });
  }
  d.addEventListener('close', () => { calla(); S.x.bienvenida = 1; escribe(); Senales.mira(); d.innerHTML = ''; $('#viaje').focus({ preventScroll: true }); });
  // al volver se sigue en la parada donde se iba
  function retoma() {
    const i = S.x.parada; if (!i || !LUGARES[i] || PAGINAS.some(p => p[0] === location.hash.slice(1))) return;
    Mapa.va(i); const a = crea(`<div id="retoma" role="status"><p>Sigues en <b>${LUGARES[i].nombre}</b>, parada ${i + 1} de 7.</p><button class="ct">Ir al inicio</button></div>`); $('#mapa').append(a);
    const quita = () => a.remove(); $('button', a).onclick = () => { quita(); Mapa.inicio(); }; setTimeout(quita, 9000);
  }
  return { abre, inicia() { if (!location.hash.slice(1) || location.hash === '#mapa') S.x.bienvenida ? retoma() : abre(); } };
})();

// Señales: una mano enseña a avanzar y a tocar, cada una hasta que la persona lo hace por primera vez.
// Debajo, un botón con palabras lleva a la siguiente parada.
const Senales = (() => {
  const MANO = '<svg viewBox="0 0 48 60" aria-hidden="true"><path d="M17 33V9a5 5 0 0 1 10 0v17l12 3c4 1 6 4 5 8l-3 13c-1 4-4 6-8 6H22c-3 0-6-2-8-4L4 39c-2-3 2-7 5-5z" fill="#fff3df" stroke="#4a2c1a" stroke-width="3" stroke-linejoin="round"/></svg>';
  const s = crea(`<div id="senal" role="status" hidden>${MANO}<b></b></div>`), sig = crea('<button id="sigue-p" hidden></button>'), v = $('#viaje'); $('#mapa').append(s, sig);
  const abierta = () => document.body.classList.contains('con-ventana') || $('#bienvenida').open;
  // lo que todavía no cabe en la pantalla de esta parada, a la derecha o más abajo
  const falta = i => { const m = $('#mapa').getBoundingClientRect(); return LUGARES[i].puntos.map(p => [p[0], $(`.punto[data-ir="${p[0]}"] span`).getBoundingClientRect()]).filter(([, r]) => r.x + r.width / 2 > m.right - 40 || r.y + 11 > m.bottom - 24).sort((a, b) => a[1].x - b[1].x)[0]?.[0]; };
  let otro = '';
  function mira() {
    const g = S.x.senal || 0, i = Math.max(0, LUGARES.findIndex(l => l.id === document.body.dataset.lugar)), a = v.scrollTop / v.clientHeight, lista = !!$('.encima-t.lista,.lugar.lista:not(#l-ciudad):not(#l-fachada)');
    if (!g && a > .5 && S.x.bienvenida) { S.x.senal = 1; guarda(); }
    const n = S.x.senal || 0, t = !S.x.bienvenida || abierta() ? '' : !n ? (DEDO ? 'Desliza el dedo hacia arriba' : 'Baja con la rueda del ratón') : n === 1 && lista ? 'Toca uno de los círculos' : '';
    s.hidden = !t; s.className = n ? 'toque' : ''; if ($('b', s).textContent !== t) $('b', s).textContent = t;
    otro = lista || !i ? falta(i) || '' : '';
    const h = i + 1 < LUGARES.length || otro; sig.hidden = !h || !S.x.bienvenida || (i ? 0 : a < .5);
    if (h) { const x = otro ? `Ver más de <b>${LUGARES[i].nombre}</b> ›` : `Siguiente parada: <b>${LUGARES[i + 1].nombre}</b> ›`, q = i + !!otro + ''; if (sig.dataset.q !== q) { sig.dataset.q = q; sig.innerHTML = x; } }
  }
  sig.onclick = () => { Mapa.para(); otro ? Mapa.muestra(otro) : Mapa.sigue(); };
  let r = 0; v.addEventListener('scroll', () => { r ||= setTimeout(() => { r = 0; mira(); }, 120); }, { passive: true });
  addEventListener('hashchange', () => { if (PAGINAS.some(p => p[0] === location.hash.slice(1)) && S.x.senal === 1) { S.x.senal = 2; guarda(); } setTimeout(mira); });
  return { mira };
})();
