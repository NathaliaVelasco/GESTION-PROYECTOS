// Páginas y navegación. Cada página: id, título, contenido, arranque y grupo del índice.
const LARGA = { day: 'numeric', month: 'long', year: 'numeric' };
const hoyLargo = () => new Date().toLocaleDateString('es-CO', LARGA);
const fechaLarga = f => new Date(f + 'T12:00').toLocaleDateString('es-CO', LARGA);
const clave = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ir = (id, s, c = '') => `<button class="${c}" data-ir="${id}">${s}</button>`;
const parr = l => l.map(p => `<p>${p}</p>`).join('');
const acua = (n, c = '') => `<div class="acua ${c}"><img src="img/${n}.webp" alt=""></div>`;
const ingre = n => `<img src="img/i-${n}.webp" alt="" width="300" height="288">`;
const cita = ([t, a]) => `<blockquote><p>“${t}”</p><cite>${a}</cite></blockquote>`;
const lista = (id, x) => (S.o[id] ||= x || []);
const LEMA = 'Los procesos son complementarios y no reemplazan un tratamiento psicológico.';
const TAZA = '<div id="taza"><img src="img/taza-corazon.webp" alt="Taza con un corazón que se llena" width="560" height="670"><i class="vapor"></i><svg viewBox="0 0 40 38" aria-hidden="true"><defs><clipPath id="lleva"><rect id="nivel" x="0" y="38" width="40" height="38"/></clipPath></defs><path clip-path="url(#lleva)" fill="#c42a3b" d="M20 37C9 27 1 20 1 11.500A10 10 0 0 1 20 7a10 10 0 0 1 19 4.500C39 20 31 27 20 37z"/></svg></div>';

const TAPAS = ['#b9573a', '#6d7a3a', '#c98a3e', '#7d8fa0', '#a4574f', '#8a9a6b', '#b0764f', '#5f7f7a', '#c17b62', '#7d1510'];
const POSES = ['campo', 'mira', 'florece', 'piensa', 'dibuja', 'respira', 'llegar', 'plenitud', 'piensa', 'dibuja'];
const G = ['La ciudad', 'La tienda', 'El comedor', 'La cocina', 'La mesa', 'El recetario', 'La ciudad de noche'];
// cada ejercicio es un cuaderno abierto: a la izquierda el texto, a la derecha la hoja para trabajar
const CUADERNOS = EJERCICIOS.map((e, i) => [e.id, e.titulo, () => `<div class="b escritorio"><div class="cuaderno" style="--tapa:${TAPAS[i % TAPAS.length]}"><div class="hoja-iz"><div><p class="paso">Ejercicio ${i + 1} de 10</p><h2>${e.titulo}</h2>${parr(e.texto)}</div>${e.id === 'carta' ? acua('a-carta') : personaje(POSES[i])}</div><i class="espiral" aria-hidden="true"></i><div class="hoja-de"><div class="mesa" id="mesa"></div><div class="fila fin"><button class="ll" id="lista" aria-pressed="${!!S.hechas[e.id]}"></button></div></div><div class="tapa" aria-hidden="true"><b>${e.titulo}</b></div></div></div>`, () => {
    ACTIVIDADES[e.id]($('#mesa')); const b = $('#lista'), di = () => { const h = S.hechas[e.id]; b.innerHTML = h ? `${estrella('#e3bd55')} Hecho el ${limpio(h)}` : 'Ya hice este ejercicio'; b.setAttribute('aria-pressed', !!h); };
    b.onclick = () => { S.hechas[e.id] ? delete S.hechas[e.id] : S.hechas[e.id] = hoyLargo(); guarda(); di(); }; di();
  }, e.id === 'carta' ? 4 : 2]);
// El nombre de quien lee, pintado en la puerta del carro
const PLACA = '<svg class="placa" viewBox="0 0 1300 750"><text x="502" y="610" text-anchor="middle" transform="rotate(-2 502 610)"></text></svg>';
const placas = () => { const v = (S.t.nombre || '').trim(), n = v.length > 12 ? v.split(/\s+/)[0] : v; $$('.placa text').forEach(t => { t.textContent = n; t.style.fontSize = Math.min(58, 128 / Math.max(1, n.length * .53)) + 'px'; }); const b = $('#estrella b'); if (b) b.textContent = v ? 'Cambiar mi nombre' : 'Escribe tu nombre'; };
const EN_COCINA = ['olla', 'tetera', 'vela', 'frasco'];
// Cada contenido aparece una sola vez, en el orden del recorrido
const PAGINAS = [
  ['nombre', 'Este libro es de', () => `<div class="b">${cielo(10, 41)}<div class="par"><form class="lee big" id="f-nombre"><h2>Este libro es de</h2>${campo('nombre', 'Mi nombre')}<div class="fila fin"><button class="ll">Ponerlo en el carro</button></div><p class="chica">Tu nombre se guarda solo en este navegador.</p></form><div class="cerca" aria-hidden="true"><div><img src="img/carro.webp" alt="">${PLACA}</div></div></div></div>`, () => {
    $('#nombre').maxLength = 24; $('#nombre').oninput = () => setTimeout(placas); placas();
    $('#f-nombre').onsubmit = e => { e.preventDefault(); if (!$('#nombre').value.trim()) return $('#nombre').focus(); escribe(); location.hash = 'mapa'; setTimeout(() => Mapa.estrena(), 120); };
  }, 0],
  ['oportunidad', '¡Cada día es una oportunidad!', () => `<div class="b"><div class="par"><div class="lee big"><h2>¡Cada día es una oportunidad!</h2>${parr(TEXTOS.oportunidad)}</div><div class="mesa"><h3>El frasco de las gracias</h3><p class="guia">Escribe un motivo y se vuelve una estrella dentro del frasco. Toca una estrella para volver a leerla.</p><div class="tarro">${dibujo('tarro')}<div id="gracias"></div></div><p class="aviso" role="status"></p><form class="fila" id="f-gracias"><label class="c" for="gracias-n" style="flex:1 1 200px;margin:0">Gracias por<input id="gracias-n" maxlength="120" autocomplete="off"></label><button class="ll">Guardar</button></form></div></div></div>`, () => {
    const l = lista('gracias'), pinta = () => { $('#gracias').innerHTML = l.map((g, i) => `<button data-i="${i}" aria-label="Gracias por ${limpio(g)}" style="left:${8 + (i % 6) * 15 + (Math.floor(i / 6) % 2) * 6}%;bottom:${2 + Math.floor(i / 6) * 15}%">${estrella(TONOS[i % 4], i * 29)}</button>`).join(''); }, di = s => { $('.aviso').textContent = s; };
    pinta(); $('#gracias').onclick = e => { const b = e.target.closest('button'); if (b) di('Gracias por ' + l[b.dataset.i]); };
    $('#f-gracias').onsubmit = e => { e.preventDefault(); const c = $('#gracias-n'), v = c.value.trim(); if (!v) return; l.push(v); if (l.length > 36) l.shift(); guarda(); pinta(); c.value = ''; di('Guardada. ¿Se la dices hoy a esa persona?'); };
  }, 0],
  ['maleta', 'Asume el riesgo de vivir', () => `<div class="b"><div class="par"><div class="lee big"><h2>Asume el riesgo de vivir</h2>${parr(TEXTOS.maleta)}</div><div class="mesa"><h3>La maleta</h3><p class="guia">Escribe algo que vienes cargando y suéltalo. No queda guardado en ninguna parte.</p><div class="valija"><svg viewBox="0 0 500 330" aria-hidden="true"><path d="M185 70V38q0-18 18-18h94q18 0 18 18v32" fill="none" stroke="#5c3a22" stroke-width="12"/><rect x="20" y="70" width="460" height="240" rx="26" fill="#d9a878" stroke="#5c3a22" stroke-width="6"/><path d="M95 70V310M405 70V310" stroke="#5c3a22" stroke-width="16" opacity=".55"/></svg><label for="carga" class="oculto">Lo que quiero soltar</label><textarea id="carga" rows="3" maxlength="160" placeholder="Una nostalgia del pasado o una añoranza del futuro"></textarea><div id="vuela" aria-hidden="true"></div></div><div class="fila" style="margin-top:14px"><button class="ll" id="suelta">Soltar</button></div><p class="aviso" role="status"></p><div class="cs">${campo('maleta-1', 'Lo que me fortalece')}${campo('maleta-2', 'Lo que me limita')}</div></div></div></div><div class="b crema"><div class="mesa sola" id="sonrisas"><h3>Una sonrisa por 21 días</h3><p class="guia">Mírate al espejo y regálate una sonrisa. Toca el sol cuando sonrías en la mañana y la luna cuando lo hagas en la noche. Si un día se te pasa, sigue en el siguiente.</p><div class="dias">${Array.from({ length: 21 }, (_, i) => `<div><b>${i + 1}</b>${[['m', 'mañana', '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'], ['n', 'noche', '<path d="M19 14A8 8 0 0 1 10 5a8 8 0 1 0 9 9Z"/>']].map(k => `<button data-k="${k[0]}${i}" aria-label="Día ${i + 1}, ${k[1]}"><svg viewBox="0 0 24 24">${k[2]}</svg></button>`).join('')}</div>`).join('')}</div><p class="aviso" role="status"></p></div></div>`, () => {
    $('#suelta').onclick = () => { const c = $('#carga'); if (!c.value.trim()) return c.focus(); const p = crea('<p></p>'); p.textContent = c.value; $('#vuela').append(p); setTimeout(() => p.remove(), 4200); c.value = ''; $('.aviso').textContent = 'La maleta pesa un poco menos.'; };
    const x = S.x.espejo ||= {}, di = () => { const n = Object.keys(x).length; $$('.dias button').forEach(b => b.setAttribute('aria-pressed', !!x[b.dataset.k])); $('#sonrisas .aviso').textContent = n === 42 ? 'Veintiún días sonriéndote. Eso ya es una costumbre.' : n ? `${n} ${n === 1 ? 'sonrisa' : 'sonrisas'} para ti` : ''; };
    $('.dias').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; if (x[k]) delete x[k]; else x[k] = 1; guarda(); di(); }; di();
  }, 0],
  ['compartir', 'Date tiempo para reír y compartir', () => `<div class="b crema"><div class="par"><div class="lee big"><h2>Date tiempo para reír y compartir</h2>${parr(TEXTOS.compartir)}<div class="cs">${campo('compartir-1', 'Esta semana quiero compartir con')}${campo('compartir-2', 'Vamos a')}</div></div><img class="usuarios" src="img/usuarios.webp" alt="Una mujer y un hombre sonríen de pie, uno junto al otro, en acuarela" width="749" height="1100"></div></div>`, , 0],
  ['metas', 'Antes de continuar', () => `<div class="b"><div class="par"><div class="lee big"><h2>Antes de continuar</h2>${parr(TEXTOS.metas)}</div><div class="mesa"><h3>Tu mente y tu corazón, de acuerdo</h3>${personaje('piensa')}<div class="cs">${campo('metas-1', 'Mi mente dice', 2)}${campo('metas-2', 'Mi corazón dice', 2)}</div>${campo('metas-3', 'Se ponen de acuerdo en')}</div></div></div><div class="b crema">${cita(CITAS.frankl)}</div>`, , 1],
  ['cocinar', 'A cocinar amor', () => `<section class="b centro">${acua('f-cosecha')}<div class="lee big"><h2>A cocinar amor</h2><p>Por nuestra parte, queremos compartir algunas recetas para que tu cuerpo y tu mente encuentren un rato de serenidad: un sentimiento y un estado mental que necesitamos para vivir, para pensar y respirar en armonía.</p><p>A partir de este momento te invitamos a cocinar amor, respirar tranquilidad y trabajar por el bienestar y el gozo.</p><p><b>¡Siéntelo en ti, vívelo con nosotros!</b></p></div></section>`, , 1],
  ['hoy', '¿Cómo llegas hoy?', () => `<div class="b"><div class="cab"><div><p class="paso">Te damos la bienvenida</p><h2>¿Cómo llegas hoy?</h2><p class="big">Toca lo que más se parezca a lo que sientes. Cada respuesta es un ingrediente: cae en la taza y le da color a su corazón.</p></div></div><div class="cocinando"><div class="elige">${INGREDIENTES.map(([id, d, n]) => `<button data-n="${id}">${ingre(d)}<span>${EJERCICIOS.find(e => e.id === id)?.siento || 'Solo quiero parar un momento'}<small>${n}</small></span></button>`).join('')}</div><div class="fogon">${TAZA}<div class="ficha" id="ficha" aria-live="polite"></div></div></div></div>`, () => cocina(), 1],
  ['comencemos', '¡Comencemos!', () => `<div class="b"><div class="cab"><div><h2>¡Comencemos!</h2><p class="big">A continuación compartiremos contigo algunos ejercicios creativos que te ayudarán a reconocer tus emociones y gestionarlas. Cada objeto del comedor guarda uno. Puedes hacerlos en orden o ir al que necesitas hoy.</p></div>${personaje('campo')}</div></div><div class="b crema">${cita(CITAS.osho)}</div>`, , 2],
  ...CUADERNOS.slice(0, 9),
  ['conozcamos', 'Conozcamos nuestras emociones', () => `<section class="b centro">${cielo(18, 23)}<div class="cab"><h2>Conozcamos nuestras emociones y trabajemos por nuestro bienestar</h2></div><div class="tres">${EMOCIONES.map(e => `<button data-ir="${e.id}">${personaje(e.pose)}<b>${e.titulo}</b></button>`).join('')}</div></section>`, , 3],
  ...EMOCIONES.map(e => [e.id, e.titulo, () => `<div class="b emo">${cielo(10, e.id.length * 17)}${personaje(e.pose)}<div><h2>${e.titulo}</h2>${cita(e.cita)}</div></div><div class="b"><div class="lee big">${parr(e.abre)}<details><summary>Seguir leyendo</summary>${parr(e.sigue)}</details><p>${e.cierra}</p></div></div><div class="b crema"><div class="mesa sola" id="mesa"></div></div>`, () => EMO[e.id]($('#mesa')), 3]),
  ...RITUALES.filter(r => EN_COCINA.includes(r.id)).map(r => ['r-' + r.id, r.titulo, () => `<div class="b"><div class="par rit">${acua(r.foto)}<div class="lee big"><h2>${r.titulo}</h2><h3>Prepara</h3><p>${r.prepara}</p><h3>El momento</h3><p>${r.momento}</p></div></div></div><div class="b crema"><div class="mesa sola llama"><div class="candela" role="timer" aria-label="Vela que acompaña la pausa"><img src="img/v-mesa.webp" alt=""><img src="img/v-plato.webp" alt=""><img src="img/v-cera.webp" alt="" id="cera"><div id="fuego"><img src="img/v-fuego.webp" alt=""></div></div><div><p class="big" id="cuanto" role="status"></p><div class="fila"><button class="ll" id="prende">Encender la pausa</button></div>${campo('r-' + r.id, r.pregunta, 2)}</div></div><p class="nota">${CUIDADO}</p></div>`, () => vela(r), 3]),
  CUADERNOS[9],
  ...RITUALES.filter(r => !EN_COCINA.includes(r.id)).map(r => ['r-' + r.id, r.titulo, () => `<div class="b"><div class="par rit">${acua(r.foto)}<div class="lee big"><h2>${r.titulo}</h2><h3>Prepara</h3><p>${r.prepara}</p><h3>El momento</h3><p>${r.momento}</p></div></div></div><div class="b crema"><div class="mesa sola llama"><div class="candela" role="timer" aria-label="Vela que acompaña la pausa"><img src="img/v-mesa.webp" alt=""><img src="img/v-plato.webp" alt=""><img src="img/v-cera.webp" alt="" id="cera"><div id="fuego"><img src="img/v-fuego.webp" alt=""></div></div><div><p class="big" id="cuanto" role="status"></p><div class="fila"><button class="ll" id="prende">Encender la pausa</button></div>${campo('r-' + r.id, r.pregunta, 2)}</div></div><p class="nota">${CUIDADO}</p></div>`, () => vela(r), 4]),
  ['jardin', 'El jardín de los aromas', () => `<div class="b"><h2>El jardín de los aromas</h2><p class="big entra">Un aroma puede devolvernos una cocina, un patio o una persona. Toca una planta y escribe a dónde te lleva.</p><div class="plantas">${PLANTAS.map(p => `<button data-p="${p[0]}">${dibujo(p[0])}<b>${p[1]}</b><small></small></button>`).join('')}</div><div id="recuerdo"></div></div>`, () => {
    const di = () => $$('.plantas button').forEach(b => { $('small', b).textContent = S.t['p-' + b.dataset.p] || ''; }), abre = k => { const p = PLANTAS.find(q => q[0] === k); $$('.plantas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === k)); $('#recuerdo').innerHTML = campo('p-' + k, `El aroma de ${p[1].toLowerCase()} me lleva a`, 2); };
    $('.plantas').onclick = e => { const b = e.target.closest('button'); if (b) { abre(b.dataset.p); $('#recuerdo textarea').focus(); } }; $('#recuerdo').oninput = () => setTimeout(di); di();
  }, 4],
  ['receta', 'Mi receta', () => `<div class="b"><div class="par"><div class="lee big"><h2>Mi receta</h2><p>Esto fue lo que cocinaste en el viaje, con tus propias palabras.</p>${TAZA}</div><div class="ficha" id="ficha"></div></div></div>`, () => miReceta(), 5],
  ['propositos', '¿Cuáles son tus propósitos?', () => `<div class="b">${cielo(8, 57)}<div class="par"><div class="lee big"><h2>¿Cuáles son tus propósitos?</h2><p>¿Qué deseas transformar o mejorar? Escríbelos y dales una fecha para implementar.</p>${personaje('plenitud')}</div><div class="mesa"><form id="f-prop">${`<label class="c" for="prop-n">Mi propósito<input id="prop-n" maxlength="140" autocomplete="off" required></label><label class="c" for="prop-f">Fecha<input type="date" id="prop-f" required></label>`}<button class="ll" style="margin-top:14px">Guardar propósito</button></form><ul id="props"></ul><p>${ir('calendario', 'Verlos en el programador', 'ct')}</p></div></div></div>`, () => {
    const l = lista('props'), pinta = () => { l.sort((a, b) => a.f < b.f ? -1 : 1); $('#props').innerHTML = l.map((p, i) => `<li class="${p.h ? 'he' : ''}"><button data-h="${i}" aria-pressed="${!!p.h}" aria-label="${p.h ? 'Marcar pendiente' : 'Marcar cumplido'}">${estrella(p.h ? '#e3bd55' : '#cfc8ba')}</button><div>${limpio(p.t)}<small>${fechaLarga(p.f)}</small></div><button data-q="${i}" class="chi">Quitar</button></li>`).join('') || '<li class="vacio">Tu primer propósito aparecerá aquí.</li>'; };
    $('#f-prop').onsubmit = e => { e.preventDefault(); l.push({ t: $('#prop-n').value.trim(), f: $('#prop-f').value }); guarda(); $('#prop-n').value = ''; pinta(); };
    $('#props').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h) l[b.dataset.h].h = !l[b.dataset.h].h; else l.splice(+b.dataset.q, 1); guarda(); pinta(); }; pinta();
  }, 5],
  ['calendario', 'Programador', () => `<div class="b"><div class="cab"><div><h2>Programador</h2><p class="big">Escoge el mes y el año. Marca mes a mes las metas y retos que te has propuesto, y toca un día para anotar algo.</p></div></div><div class="mando"><button class="ct" id="m-a" aria-label="Anterior">‹</button><label id="l-mes">Mes<select id="mes">${MESES.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select></label><label>Año<input type="number" id="ano" min="1900" max="2999" inputmode="numeric"></label><button class="ct" id="m-d" aria-label="Siguiente">›</button><span class="sep"></span><button class="chi" data-v="mes">El mes</button><button class="chi" data-v="ano">Todo el año</button></div><div id="programa"></div></div>`, () => programador(), 5],
  ['notas', 'Notas', () => `<div class="b"><div class="cab">${personaje('trae')}<h2>Notas</h2></div><div class="hoja-carta" style="margin-top:20px">${campo('notas', 'Lo que quieras guardar', 16)}</div></div>`, , 5],
  ['montana', 'Cuatro reglas para la montaña', () => `<section class="b centro">${acua('f-montana', 'ancha')}${cita(CITAS.montana)}</section>`, , 6],
  ['cierre', 'Experiencias que perduran y transforman', () => `<section class="b centro vino">${cielo(14, 91)}<img src="img/logo.png" alt="Simoné" class="logo osc"><img src="img/logo-claro.png" alt="Simoné" width="1242" height="309" class="logo cla"><h2>Experiencias que perduran y transforman</h2><div class="anfitriona"><img src="img/nathalia.webp" alt="Nathalia Velasco sonríe mientras hojea un recetario ilustrado en la mesa de la cocina, en acuarela" width="760" height="760"><p>Gracias por cocinar con nosotros<b>Nathalia Velasco</b><small>Directora de Simoné</small></p></div><p><button class="ll clara" data-ir="regalar">Regalar esta experiencia</button></p><p class="big">${LEMA}</p><p class="big"><a href="https://wa.me/573217738039" target="_blank" rel="noopener">WhatsApp 321 773 8039</a><br><a href="https://www.experienciasimone.com" target="_blank" rel="noopener">www.experienciasimone.com</a><br>nathalia@experienciasimone.com<br>@experienciasimone</p>${CANCION || !HAY_MUSICA ? '' : '<p class="chica">Música original compuesta para este libro.</p>'}<p class="chica">© Simoné, Desarrollo humano a través del arte. Bogotá, Colombia. Lo que pintas y escribes se guarda solo en este navegador. Simoné no lo recibe.</p></section>`, , 6],
  ['regalar', 'Regala esta experiencia', () => `<div class="b"><div class="par"><div class="lee big"><h2>Regala esta experiencia</h2><p>¿Quién te gustaría que hiciera este viaje? Escríbele una tarjeta, descárgala y envíasela.</p>${campo('regalo-para', 'Para')}${campo('regalo-dice', 'Lo que quiero decirte', 3)}${campo('regalo-de', 'De')}<div class="fila" style="margin-top:18px"><button class="ll" id="baja">Descargar la tarjeta</button><a class="ct" href="https://wa.me/573217738039?text=${encodeURIComponent('Hola, quiero regalar la experiencia Recetas de amor para el alma.')}" target="_blank" rel="noopener">Regalar el libro por WhatsApp</a></div><p class="aviso" role="status"></p><p class="chica">La tarjeta se queda en tu dispositivo. Por WhatsApp te contamos cómo entregar el libro.</p></div><div><canvas id="tarjeta" width="1200" height="1500" role="img" aria-label="Tarjeta de regalo con la ciudad de noche"></canvas></div></div></div>`, () => {
    const pinta = () => tarjeta($('#tarjeta')); $('#regalo-dice').maxLength = 220; $('#regalo-para').maxLength = $('#regalo-de').maxLength = 40;
    $('#pagina .lee').oninput = () => setTimeout(pinta); $('#baja').onclick = () => bajaImagen(() => tarjeta(document.createElement('canvas')), 'recetas-de-amor-para-ti.png'); pinta();
  }, 6],
];

// Preguntas para mirar cada emoción, tomadas del texto
const EMO = {
  ansiedad(c) { c.innerHTML = `<h3>Ocúpate en lugar de preocuparte</h3>${campo('ansiedad-1', 'Lo que me preocupa')}<div class="dos">${campo('ansiedad-2', 'Lo que está en mis manos hoy', 3)}${campo('ansiedad-3', 'Lo que no puedo prever y dejo ir', 3)}</div><div class="fila fin"><button class="ll" id="aire">Respirar un minuto</button></div>`; $('#aire', c).onclick = () => $('#b-respira').click(); },
  tristeza(c) { c.innerHTML = `<h3>Una pausa para hacer balance</h3>${campo('tristeza-1', 'Lo que perdí o lo que extraño', 2)}${campo('tristeza-2', 'Lo que necesito para ir a mi propio ritmo', 2)}${campo('tristeza-3', 'Un motivo de alegría, por pequeño que sea')}<p class="nota">Si la tristeza no te deja seguir con tu día o sientes que es demasiado, busca a alguien de confianza y a un profesional de la salud. Pedir compañía también es cuidarte.</p>`; },
  miedo(c) {
    c.innerHTML = `<h3>Date la oportunidad de decir</h3>${campo('miedo-1', 'Tengo miedo a')}<div class="dos">${campo('miedo-2', '¿Qué significaría esto?', 3)}${campo('miedo-3', '¿Qué implicaciones tiene?', 3)}</div><div class="fila fin"><button class="ll" id="salta">Arriesgarme a saltar</button></div><div class="salto" role="status"></div>`;
    $('#salta', c).onclick = () => { $('.salto', c).innerHTML = `${personaje('plenitud')}<div><p>“Muy bien, lo he experimentado, lo reconozco y ahora necesito desprenderme.”</p><p class="volar">¡Puedo volar, puedo lograrlo, puedo hacerlo!</p></div>`; RayosX.pinta(); };
  },
};

// La vela se consume mientras dura la pausa
let tic;
function vela(r) {
  const T = r.min * 60; let q = T, fin = 0, lista = false; const b = $('#prende');
  const pinta = () => { const h = .5 + .5 * q / T; $('#cera').style.transform = `scaleY(${h})`; $('#fuego').style.transform = `translateY(${(1 - h) * 33}%)`; $('#fuego').style.display = tic ? '' : 'none'; $('#cuanto').textContent = lista ? 'La pausa terminó. Quédate un poco más si quieres.' : tic ? `Quedan ${Math.ceil(q / 60)} ${Math.ceil(q / 60) === 1 ? 'minuto' : 'minutos'}. No tienes que mirar el reloj.` : q < T ? 'La vela te espera.' : `Una pausa de ${r.min} minutos.`; b.textContent = lista ? 'Volver a encender' : tic ? 'Apagar un momento' : 'Encender la pausa'; };
  b.onclick = () => {
    if (lista) { lista = false; q = T; }
    if (tic) { clearInterval(tic); tic = 0; } else { fin = Date.now() + q * 1000; tic = setInterval(() => { q = Math.max(0, (fin - Date.now()) / 1000); if (!q) { clearInterval(tic); tic = 0; lista = true; S.hechas['r-' + r.id] = hoyLargo(); guarda(); } pinta(); }, 500); } pinta();
  }; pinta();
}

// El corazón de la taza toma color con los ingredientes y se llena al vivirlos
const ritualDe = id => id === 'rituales' ? 'r-vela' : id;
function corazon() {
  const l = lista('receta'), van = l.filter(id => S.hechas[ritualDe(id)]).length, lleno = l.length ? Math.max(Math.min(.6, .28 + .09 * l.length), .28 + .72 * van / l.length) : 0;
  $('#nivel').setAttribute('y', 38 - 38 * lleno); $('#taza').classList.toggle('llena', lleno === 1); $('#taza').dataset.lleno = lleno.toFixed(2); return lleno;
}
// En la ventana de la tienda se escogen los ingredientes; sus objetos quedan brillando más adelante en el viaje
function cocina() {
  const l = lista('receta');
  const pinta = () => {
    $$('.elige button').forEach(b => b.setAttribute('aria-pressed', l.includes(b.dataset.n))); corazon(); Mapa.brilla();
    $('#ficha').innerHTML = l.length ? `<h3>Mis ingredientes de hoy</h3><p class="chica">${hoyLargo()}</p><ul>${l.map(id => `<li>${ir(ritualDe(id), INGREDIENTES.find(i => i[0] === id)[2], S.hechas[ritualDe(id)] ? 'chi he' : 'chi')}</li>`).join('')}</ul><p>Cada ingrediente guarda un momento para ti. Tócalo para vivirlo ahora, o búscalo brillando en el camino.</p><div class="fila"><button class="ll" id="sigue">Seguir el viaje</button><button class="ct" id="vacia">Vaciar la taza</button></div>` : '<h3>Mis ingredientes de hoy</h3><p class="guia">La taza está lista. Escoge tu primer ingrediente.</p>';
    if (l.length) { $('#sigue').onclick = () => { location.hash = 'mapa'; }; $('#vacia').onclick = () => { l.length = 0; guarda(); pinta(); $('.elige button').focus({ preventScroll: true }); }; }
  };
  $('.elige').onclick = e => {
    const b = e.target.closest('[data-n]'); if (!b) return; const id = b.dataset.n, i = l.indexOf(id);
    if (i >= 0) l.splice(i, 1); else l.push(id); guarda(); pinta(); if (i < 0) Musica.nota(l.length - 1);
    if (i < 0 && !calma.matches) { // el ingrediente vuela hasta la taza
      const de = $('img', b).getBoundingClientRect(), a = $('#taza').getBoundingClientRect(), v = $('img', b).cloneNode(); v.className = 'vuelo'; v.style.cssText = `left:${de.x}px;top:${de.y}px;width:${de.width}px`; document.body.append(v);
      const dx = a.x + a.width / 2 - de.x - de.width / 2, dy = Math.max(60, Math.min(innerHeight - 90, a.y + a.height * .42)) - de.y - de.height / 2;
      v.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${Math.min(0, dy) - 90}px) scale(1.25) rotate(40deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.35) rotate(160deg)`, opacity: .3 }], { duration: 800, easing: 'ease-in-out' }).onfinish = () => v.remove();
    }
  }; pinta();
}

// En el recetario se lee lo que la persona cocinó: sus ingredientes, lo que hizo y lo que escribió
function miReceta() {
  const l = lista('receta'), h = [...new Set([...l.map(ritualDe), ...EJERCICIOS.map(e => e.id), ...RITUALES.map(r => 'r-' + r.id)])].filter(id => l.includes(id) || l.map(ritualDe).includes(id) || S.hechas[id]), nom = id => PAGINAS.find(p => p[0] === id)[1];
  const dijo = id => id === 'carta' ? '' : Object.keys(S.t).filter(k => k === id || k.startsWith(id + '-')).sort().map(k => S.t[k].trim()).find(Boolean) || '', lleno = corazon();
  $('#ficha').innerHTML = h.length ? `<p class="chica">${hoyLargo()}</p><ol>${h.map(id => { const i = INGREDIENTES.find(x => ritualDe(x[0]) === id), t = dijo(id); return `<li class="${S.hechas[id] ? 'he' : ''}">${S.hechas[id] ? estrella('#e3bd55') : ''}<b>${nom(id)}</b>${i && l.includes(i[0]) ? `<small>${i[2]}</small>` : ''}${t ? `<q>${limpio(t)}</q>` : ''}${S.hechas[id] ? '' : '<small>Te espera en el camino</small>'}</li>`; }).join('')}</ol><p class="chica">${lleno === 1 ? 'El corazón de tu taza está lleno.' : 'El corazón se llena a medida que vives tu receta.'}</p>` : '<p class="guia">Tu receta se escribe sola con los ingredientes que escoges al llegar y lo que haces en el camino.</p>';
}

// Programador: la persona escoge o escribe el mes y el año; lo guardado queda por fecha
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
function programador() {
  const h = new Date(), v = S.x.programa ||= {}, DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], n = S.x.dias ||= {}; let a = v.a ?? h.getFullYear(), m = v.m ?? h.getMonth(), sel = clave(h);
  const del = k => lista('props').filter(x => x.f === k), caja = $('#programa');
  const dias = () => { const ini = (new Date(a, m, 1).getDay() + 6) % 7, fin = new Date(a, m + 1, 0).getDate(), hoy = clave(new Date()); $('#calen').innerHTML = DIAS.map(d => `<b>${d.slice(0, 3)}<span>${d.slice(3)}</span></b>`).join('') + '<i></i>'.repeat(ini) + Array.from({ length: fin }, (_, i) => { const k = clave(new Date(a, m, i + 1)), p = del(k); return `<button data-d="${k}" class="${k === hoy ? 'hoy' : ''}" aria-pressed="${k === sel}" aria-label="${fechaLarga(k)}${p.length || n[k] ? ', con notas' : ''}"><em>${i + 1}</em>${p.map(x => `<span class="pr">${limpio(x.t)}</span>`).join('')}${n[k] ? `<span>${limpio(n[k])}</span>` : ''}</button>`; }).join(''); };
  const dia = k => { sel = k; $('#dia').innerHTML = `<label class="c" for="nota-dia">${fechaLarga(k)}<textarea id="nota-dia" rows="2" maxlength="200">${limpio(n[k])}</textarea></label>${del(k).map(x => `<p class="aviso">Propósito: ${limpio(x.t)}</p>`).join('')}`; $('#nota-dia').oninput = e => { const s = e.target.value; if (s) n[k] = s; else delete n[k]; guarda(); dias(); }; dias(); };
  const pinta = () => {
    $('#mes').value = m; $('#ano').value = a; $('#l-mes').hidden = v.v === 'ano'; $$('.mando [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === (v.v || 'mes')));
    if (v.v === 'ano') { caja.innerHTML = `<div class="anual">${MESES.map((x, i) => `<div>${campo(`mes-${a}-${i + 1}`, x, 4)}<button class="chi" data-m="${i}">Ver los días</button></div>`).join('')}</div>`; return; }
    caja.innerHTML = `<div class="calen" id="calen"></div><div id="dia"></div>${campo(`mes-${a}-${m + 1}`, `Metas y retos de ${MESES[m].toLowerCase()} de ${a}`, 4)}`;
    if (!sel.startsWith(clave(new Date(a, m, 1)).slice(0, 8))) sel = clave(new Date(a, m, 1)); dia(sel);
  };
  const pon = (na, nm) => { const d = new Date(na, nm, 1); a = v.a = d.getFullYear(); m = v.m = d.getMonth(); guarda(); pinta(); };
  caja.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.d) { dia(b.dataset.d); $('#nota-dia').focus({ preventScroll: true }); } else if (b.dataset.m) { v.v = 'mes'; pon(a, +b.dataset.m); } };
  $('#mes').onchange = e => pon(a, +e.target.value); $('#ano').onchange = e => { const x = parseInt(e.target.value, 10); x >= 1900 && x <= 2999 ? pon(x, m) : pinta(); };
  $('#m-a').onclick = () => v.v === 'ano' ? pon(a - 1, m) : pon(a, m - 1); $('#m-d').onclick = () => v.v === 'ano' ? pon(a + 1, m) : pon(a, m + 1);
  $$('.mando [data-v]').forEach(b => { b.onclick = () => { v.v = b.dataset.v; guarda(); pinta(); }; }); pinta();
}

const Libro = (() => {
  let n = -1, vuelve; const pag = $('#pagina'), ven = $('#ventana'), fondo = ['#mapa', '#ruta', '#b-viaja'].map(s => $(s)), noche = () => document.body.classList.contains('noche');
  // Sin página en la dirección se ve el mapa; con página, su ventana encima
  function abre() {
    const id = location.hash.slice(1), antes = n; n = PAGINAS.findIndex(p => p[0] === id); clearInterval(tic); tic = 0; const si = n >= 0;
    ven.hidden = $('#velo').hidden = !si; Musica.ventana(si); Magia.ventana(si); fondo.forEach(x => { x.inert = si; }); document.body.classList.toggle('con-ventana', si);
    if (!si) { pag.innerHTML = ''; Mapa.brilla(); RayosX.pinta(); if (antes >= 0) { if (vuelve?.dataset.ir !== PAGINAS[antes][0]) { Mapa.muestra(PAGINAS[antes][0], true); vuelve = $(`.punto[data-ir="${PAGINAS[antes][0]}"]`); } (vuelve?.isConnected ? vuelve : $('#viaje')).focus({ preventScroll: true }); vuelve = null; } return; }
    Mapa.para(); pag.innerHTML = PAGINAS[n][2](); PAGINAS[n][3]?.(); pag.scrollTop = 0; $('#v-titulo').textContent = G[PAGINAS[n][4]]; $('#hilo').style.width = (n + 1) / PAGINAS.length * 100 + '%';
    $('#b-antes').disabled = !n; $('#b-despues').disabled = n === PAGINAS.length - 1; if (antes < 0) pag.focus({ preventScroll: true }); RayosX.pinta();
  }
  const cierra = () => { location.hash = 'mapa'; };
  const ve = i => { if (PAGINAS[i]) { location.hash = PAGINAS[i][0]; pag.focus({ preventScroll: true }); } };
  addEventListener('hashchange', abre);
  addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) { $('#indice').close(); if (b.matches('.punto')) vuelve = b; ve(PAGINAS.findIndex(p => p[0] === b.dataset.ir)); } });
  addEventListener('keydown', e => { if (e.target.closest('input,textarea') || $('dialog[open]')) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) n < 0 ? Mapa.paso(d) : ve(n + d); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && n >= 0 && !$('dialog[open]') && $('#rayos').hidden) cierra(); });
  $('#b-cierra').onclick = $('#velo').onclick = cierra; $('.marca').onclick = () => n < 0 && Mapa.inicio();
  $('#b-antes').onclick = () => ve(n - 1); $('#b-despues').onclick = () => ve(n + 1);

  const di = $('#indice');
  $('#b-indice').onclick = () => {
    di.innerHTML = `<div class="cie"><h2 style="font-size:30px">Índice</h2><button class="ct" data-x>Cerrar</button></div>${G.map((g, k) => `<h3>${g}</h3><ul>${PAGINAS.filter(p => p[4] === k).map(p => `<li><button data-ir="${p[0]}" class="${S.hechas[p[0]] ? 'he' : ''}" ${p === PAGINAS[n] ? 'aria-current="page"' : ''}>${p[1]}</button></li>`).join('')}</ul>`).join('')}`; di.showModal();
  };
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); }));

  // Canal de respiración: cuatro tiempos para tomar aire y cuatro para soltarlo
  const re = $('#respira'); let ai;
  $('#b-respira').onclick = () => {
    re.innerHTML = `<div class="cie"><h3>Una pausa para respirar</h3><button class="ct" data-x>Cerrar</button></div><div class="aire"><i class="glo"></i>${personaje('respira')}</div><p class="di" role="status"></p><p>Si te mareas, respira normal y descansa.</p>`; re.showModal(); RayosX.pinta();
    let t = 0; const paso = () => { if (t === 14) { clearInterval(ai); $('.di', re).textContent = 'Vuelve cuando quieras'; $('.glo', re).classList.remove('gr'); return; } $('.di', re).textContent = t % 2 ? 'Suelta el aire' : 'Toma aire'; $('.glo', re).classList.toggle('gr', !(t % 2)); t++; };
    $('.di', re).textContent = 'Acomódate'; clearInterval(ai); ai = setInterval(paso, 4000);
  };
  re.addEventListener('close', () => { clearInterval(ai); RayosX.pinta(); });

  const bt = $('#b-tema'), rot = () => { $('span', bt).textContent = noche() ? 'Día' : 'Noche'; };
  // De seis de la tarde a seis de la mañana es de noche, según la hora del celular. El botón la prueba hasta el siguiente cambio de hora.
  const esHora = () => { const h = new Date().getHours(); return h >= 18 || h < 6; }; let toca = esHora(), pedido = 0;
  const pon = async (v, ya) => {
    const yo = ++pedido;
    if (v) { const ims = $$('.lugar:not(#l-noche)').map(l => $('.nocturna', l) || $('.capa > img', l).insertAdjacentElement('afterend', Object.assign(new Image(), { className: 'nocturna', alt: '', draggable: false, src: `img/n-${l.id.slice(2)}.webp` }))), cerca = ims[Math.max(0, LUGARES.findIndex(l => l.id === document.body.dataset.lugar))]; if (!ya && cerca) await Promise.race([cerca.decode().catch(() => {}), new Promise(r => setTimeout(r, 2500))]); }
    if (yo === pedido) { document.body.classList.toggle('noche', v); rot(); RayosX.pinta(); }
  };
  bt.onclick = () => pon(!noche());
  const reloj = () => { const h = esHora(); if (h !== toca) { toca = h; pon(h); } }; setInterval(reloj, 30000); document.addEventListener('visibilitychange', () => document.hidden || reloj());

  // Lo que Port X-Ray puede mirar, solo de lectura
  return { abre, luz: () => { pon(toca, true); rot(); }, mira: () => ({ titulo: n < 0 ? 'Mapa: ' + Mapa.lugar() : PAGINAS[n][1], hay: n < 0 ? Mapa.hay() : n < PAGINAS.length - 1, poses: $$('#pagina .per').map(x => x.dataset.pose), aire: re.open, noche: noche() }) };
})();
