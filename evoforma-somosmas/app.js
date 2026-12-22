{
// Preguntas de cierre por estación: [pregunta, opciones, índice correcto, explicación]
const Q = {
esencia: [
 ['¿A qué Objetivos de Desarrollo Sostenible contribuye nuestra misión?', ['A los objetivos 1 y 5', 'A los objetivos 8 y 9', 'A los objetivos 13 y 14'], 1, 'El 8 habla de trabajo decente y crecimiento económico; el 9, de industria, innovación e infraestructura.'],
 ['El briefing detalla hitos y aspectos no negociables de cada proyecto. ¿A qué pilar del modelo de gestión pertenece?', ['Comunicación', 'Organización', 'Calidad'], 0, 'En Comunicación, las áreas conocen los objetivos del cliente a través del briefing.']],
marca: [
 ['¿Con qué arquetipo nos identificamos como marca?', ['Explorador', 'Cuidador', 'Gobernante'], 2, 'El gobernante o líder representa marcas fuertes, estables, dominantes y estructuradas.'],
 ['Un cliente llama alterado por un cambio de último minuto en el montaje. ¿Qué respuesta refleja nuestra marca?', ['Explicarle que ya es tarde y cerrar la conversación', 'Asumir la situación y resolver con asertividad', 'Prometerle cualquier cosa para que quede tranquilo'], 1, 'Somos una marca capaz de asumir el caos y resolver con asertividad.']],
talento: [
 ['Priorizar tareas, establecer objetivos y equilibrar el trabajo y el ocio describe:', ['Organización y gestión del tiempo', 'Atención al detalle', 'Inspiración al logro'], 0, 'Es una de las seis capacidades colectivas.'],
 ['¿Qué distingue empoderar de delegar?', ['Supervisar cada paso de la tarea', 'Repartir más tareas en el equipo', 'Transferir poder para decidir'], 2, 'Al empoderar, la persona puede tomar decisiones por sí misma.']],
etica: [
 ['Un proveedor te ofrece un descuento personal si recomiendas su cotización. ¿Qué haces?', ['Lo acepto si su cotización era la mejor', 'No lo acepto, porque genera un compromiso deshonesto', 'Lo acepto y le cuento después a mi líder'], 1, 'La política antisoborno no permite beneficios que generen compromisos a cambio de manera deshonesta.'],
 ['Tienes una inquietud sobre tu trabajo. ¿Cuál es el primer paso de la ruta?', ['Hablar con mi líder inmediato', 'Escribir directamente a la gerencia', 'Comentarlo en el grupo del equipo'], 0, 'El líder la transmite a Gestión Humana, que activa la ruta.']],
celula: [
 ['¿Cuáles son los procesos misionales?', ['Financiera y Comercial', 'Producción y Gestión Humana', 'Creatividad y Planeación'], 2, 'Financiera y Comercial son estratégicos; Producción y Gestión Humana son complementarios.'],
 ['En la ruta de Creatividad, ¿en qué momento se recibe el brief?', ['Génesis', 'Convergencia', 'Artesanía'], 0, 'Génesis es el kickoff: recibe el brief, definición y entrada creativa.']],
liderazgo: [
 ['¿Cuáles son las tres habilidades del liderazgo humanista?', ['Ordenar, medir y corregir', 'Dirigir, gestionar y entrenar', 'Planear, delegar y evaluar'], 1, 'El líder humanista debe tener las tres.'],
 ['¿Cómo se comprueba que existe un liderazgo humanista?', ['Los seguidores pueden liderarse a sí mismos', 'El líder conoce cada detalle del trabajo', 'El equipo compite por el mejor resultado'], 0, 'Entrenar permite la auto orientación y la independencia.']],
reglamento: [
 ['¿Con cuánta anticipación se solicita un permiso?', ['Un día', 'Una semana', 'Tres días'], 2, 'El formato se pide en Gestión Humana y lo autoriza tu jefe inmediato.'],
 ['¿Qué días se paga la nómina?', ['Los días 5 y 20', 'Los días 15 y 30', 'El último día del mes'], 0, 'El pago es quincenal, los días 5 y 20 de cada mes.']],
convivencia: [
 ['¿Cómo se presenta una queja ante el comité de convivencia?', ['De forma anónima, en un buzón', 'Por escrito, al secretario o secretaria del comité', 'Verbalmente, a cualquier integrante'], 1, 'No se reciben quejas anónimas ni verbales. El plazo máximo es de 6 meses después de los hechos.'],
 ['¿Cuál de estas situaciones no es acoso laboral?', ['Burlarse de la forma de vestir de alguien', 'Comentar en público un hecho íntimo', 'Formular un memorando'], 2, 'Las circulares, los memorandos y los actos para mantener la disciplina no son acoso.']],
sst: [
 ['Una caja cae a tu lado. No hiere a nadie ni daña nada. ¿Qué ocurrió?', ['Un incidente de trabajo', 'Un accidente de trabajo', 'Nada que deba reportar'], 0, 'Tiene las mismas causas que un accidente, por eso se comunica siempre.'],
 ['Un compañero se lesiona trabajando. ¿Qué haces primero?', ['Esperar a que termine la jornada', 'Informar de inmediato al jefe, a Salud Ocupacional o al COPASST', 'Llevarlo a casa para que descanse'], 1, 'Después, la persona encargada de SST llama a la ARL y se coordina el traslado a la IPS.']],
zonas: [
 ['¿Dónde deben permanecer las maletas durante la jornada?', ['En el puesto de trabajo', 'En la recepción', 'En los casilleros, el 100% del tiempo'], 2, 'Al final de la jornada se efectúa una revisión de implementos.']]
};
const TAR = ['Trabajo en alturas', 'Trabajo en caliente', 'Energías peligrosas', 'Sustancias químicas'];
const CASOS = [
 ['Instalas un pendón a 3 metros, desde una escalera.', 0, 'Supera los 2 metros de altura.'],
 ['Sueldas la base metálica de un stand.', 1, 'La soldadura genera arco eléctrico, chispas y calor extremo.'],
 ['Desarmas una máquina recién desconectada para cambiarle una pieza.', 2, 'Puede guardar energía residual aunque esté apagada.'],
 ['Abres un envase con un rombo rojo y una silueta en la etiqueta.', 3, 'El rombo avisa de un peligro grave para la salud.'],
 ['Pules una estructura en el taller y saltan chispas.', 1, 'El pulido es trabajo en caliente.'],
 ['Ajustas luminarias desde una plataforma elevadora.', 0, 'La plataforma también es trabajo en alturas.'],
 ['Revisas un tablero eléctrico que sigue conectado.', 2, 'Hay corriente activa.'],
 ['Limpias rodillos con un solvente industrial.', 3, 'Hay exposición a una sustancia química.']];
const EPP = [['casco','Casco'],['tapaoidos','Tapa oídos'],['guantes','Guantes'],['botas','Botas'],['tapabocas','Tapabocas'],['copa','Protector en copa'],['monogafas','Monogafas'],['arnes','Arnés']];
const NEC = [
 ['Montas la cabecera de un stand a 4 metros, sobre un andamio.', ['casco','arnes','botas','guantes'], 'Antes de subir se revisan el arnés, los anclajes y el andamio.'],
 ['Pules la soldadura de una estructura metálica en el taller.', ['monogafas','oido','tapabocas','guantes','botas'], 'Según la tarea, la matriz de EPP puede exigir además careta y ropa de protección.'],
 ['Descargas del camión cajas y estructuras pesadas.', ['guantes','botas','casco'], 'Las manos, los pies y la cabeza son los más expuestos.']];
const EX = [
 ['Los EPP son indispensables ante riesgos específicos que:', ['No pueden ser aislados o eliminados', 'Ya fueron eliminados por completo', 'Solo existen en la planta'], 0],
 ['¿Desde qué altura hablamos de trabajo en alturas?', ['Más de 1 metro', 'Más de 2 metros', 'Más de 5 metros'], 1],
 ['La soldadura y el pulido son:', ['Energías peligrosas', 'Sustancias químicas', 'Trabajo en caliente'], 2],
 ['Una máquina está apagada y desconectada. ¿Puede causar daño todavía?', ['No, apagada ya es segura', 'Sí, puede conservar energía residual', 'Solo si es muy antigua'], 1],
 ['Antes de subir a un andamio debes:', ['Revisar el equipo y la estructura, y seguir el procedimiento', 'Subir rápido para reducir el tiempo de exposición', 'Pedir que alguien sostenga la base y subir'], 0],
 ['Hay ruido alto y constante en el taller. ¿Qué te protege?', ['Las monogafas', 'El casco de seguridad', 'El protector auditivo en copa'], 2],
 ['¿Qué avisa este pictograma?', ['Peligro grave para la salud', 'Material frágil', 'Zona de primeros auxilios'], 0, 'pictograma'],
 ['¿En qué labores suelen liberarse de forma descontrolada las energías peligrosas?', ['En el diseño del stand', 'En el mantenimiento de máquinas', 'En la entrega al cliente'], 1],
 ['¿Qué elemento evita o detiene una caída desde altura?', ['Las botas de seguridad', 'Los guantes', 'El arnés'], 2],
 ['Un compañero va a subir sin arnés porque “es un momentico”. ¿Qué haces?', ['Lo dejo, él conoce su trabajo', 'Lo detengo y aviso: nada justifica un acto inseguro', 'Le pido que suba con cuidado'], 1]];

const KEY = 'adn-evoforma-v1', IDS = [...document.querySelectorAll('.stations a')].map(a => a.dataset.id), $ = s => document.querySelector(s);
let st = {mode: 'ind', done: {}, ans: {}, txt: {}, exam: null};
try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const radios = (id, opts, cls = '') => `<div class="opts ${cls}">${opts.map((o, i) => `<label><input type="radio" id="${id}-${i}" name="${id}" value="${i}"${st.ans[id] === i ? ' checked' : ''}>${o}</label>`).join('')}</div>`;
const field = (id, q, opts, cls, pic) => `<fieldset data-q="${id}"><legend>${q}${pic ? `<img src="img/${pic}.webp" alt="Rombo rojo con una silueta y una estrella blanca en el pecho">` : ''}</legend>${radios(id, opts, cls)}<p class="fb" aria-live="polite"></p></fieldset>`;
const say = (id, ok, t) => { const p = $(`[data-q="${id}"] .fb`); p.className = 'fb ' + (ok ? 'good' : 'bad'); p.innerHTML = t; };

// Cierre de cada estación
for (const el of document.querySelectorAll('.check')) {
  const s = el.dataset.s;
  el.innerHTML = `<h3>Comprueba lo que sabes</h3><p>Responde bien ${Q[s].length > 1 ? 'las dos preguntas' : 'la pregunta'} para completar esta estación.</p>${Q[s].map((q, i) => field(`${s}${i}`, q[0], q[1])).join('')}<button type="button" id="ok-${s}">Comprobar</button><p class="res" aria-live="polite"></p>`;
  $('#ok-' + s).onclick = () => grade(s, el);
  if (st.done[s]) grade(s, el);
}
function grade(s, el) {
  let good = 0;
  Q[s].forEach((q, i) => {
    const id = s + i, a = st.ans[id], ok = a === q[2];
    if (ok) good++;
    say(id, ok, ok ? 'Correcto. ' + q[3] : a == null ? 'Elige una respuesta.' : `Todavía no. <a href="#${s}">Repasa la estación</a> e inténtalo de nuevo.`);
  });
  const all = good === Q[s].length, nx = IDS[IDS.indexOf(s) + 1];
  if (all) st.done[s] = 1;
  el.querySelector('.res').innerHTML = all ? `Estación completa. ${nx ? `<a href="${target(nx)}" data-next="${nx}">Seguir a la próxima</a>` : '<a href="#ruta">Ver mi avance</a>'}` : '';
  save(); paint();
}

// Primer reto
$('#clasifica').innerHTML = CASOS.map((c, i) => field('cl' + i, c[0], TAR, 'row')).join('') + '<p class="res" id="r-cl" aria-live="polite"></p>';
function clasifica(i) {
  const a = st.ans['cl' + i]; if (a == null) return;
  const c = CASOS[i], ok = a === c[1];
  say('cl' + i, ok, ok ? 'Correcto. ' + c[2] : 'Todavía no. Vuelve a mirar qué puede causar el daño.');
  const n = CASOS.filter((c, k) => st.ans['cl' + k] === c[1]).length;
  $('#r-cl').textContent = `${n} de ${CASOS.length} situaciones bien clasificadas`;
}
CASOS.forEach((c, i) => clasifica(i));

// Segundo reto
$('#equipa').innerHTML = NEC.map((n, i) => `<fieldset data-q="eq${i}"><legend>${n[0]}</legend><div class="opts epp">${EPP.map(e => `<label><input type="checkbox" id="eq${i}-${e[0]}" data-eq="${i}" value="${e[0]}"${(st.ans['eq' + i] || []).includes(e[0]) ? ' checked' : ''}><img src="img/${e[0]}.webp" alt=""><span>${e[1]}</span></label>`).join('')}</div><p class="fb" aria-live="polite"></p><button type="button" id="b-eq${i}">Revisar mi equipo</button></fieldset>`).join('');
const NAME = Object.fromEntries(EPP); NAME.oido = 'un protector auditivo';
NEC.forEach((n, i) => $('#b-eq' + i).onclick = () => {
  const m = (st.ans['eq' + i] || []), has = m.map(x => x === 'copa' || x === 'tapaoidos' ? 'oido' : x);
  const falta = n[1].filter(x => !has.includes(x)), sobra = m.filter((x, k) => !n[1].includes(has[k]));
  let t = falta.length ? `Te ${falta.length > 1 ? 'faltan' : 'falta'}: ${falta.map(x => NAME[x].toLowerCase()).join(', ')}.` : 'Tienes lo esencial. ' + n[2];
  if (sobra.length) t += ` No es lo esencial aquí: ${sobra.map(x => NAME[x].toLowerCase()).join(', ')}.`;
  say('eq' + i, !falta.length, t);
});

// Evaluación
$('#examen').innerHTML = EX.map((q, i) => field('ex' + i, q[0], q[1], '', q[3])).join('') + '<button type="button" id="b-ex">Calificar mi evaluación</button><p class="res" id="r-ex" aria-live="polite"></p>';
$('#b-ex').onclick = () => {
  const miss = EX.findIndex((q, i) => st.ans['ex' + i] == null);
  if (miss > -1) { $('#r-ex').textContent = `Te falta responder la pregunta ${miss + 1}.`; return; }
  const n = EX.filter((q, i) => st.ans['ex' + i] === q[2]).length, d = new Date();
  EX.forEach((q, i) => { const ok = st.ans['ex' + i] === q[2]; say('ex' + i, ok, ok ? 'Correcto.' : 'Repasa este punto en la capacitación.'); });
  if (!st.exam || n >= st.exam.n) st.exam = {n, d: d.toLocaleDateString('es-CO', {day: 'numeric', month: 'long', year: 'numeric'})};
  if (n >= 8) st.done.proteccion = 1;
  $('#r-ex').innerHTML = `${n} de 10. ${n >= 8 ? 'Aprobaste. <a href="#compromiso">Escribe tu compromiso</a>' : 'Necesitas 8. Repasa los puntos marcados y vuelve a intentarlo.'}`;
  save(); paint();
};

// Constancia
function certText() {
  const n = IDS.filter(i => st.done[i]).length;
  return `Constancia de autoevaluación\nADN Evoforma Latam, ${st.mode === 're' ? 'reinducción' : 'inducción'}\nNombre: ${st.txt.nombre || ''}\nÁrea: ${st.txt.area || ''}\nEstaciones completas: ${n} de ${IDS.length}\nProtección y tareas de alto riesgo: ${st.exam.n} de 10, ${st.exam.d}\nCompromiso: ${st.txt.compromiso || ''}`;
}
function cert() {
  const c = $('#constancia'), t = st.txt;
  if (!st.exam || st.exam.n < 8) { c.innerHTML = '<h3>Tu constancia</h3><p>Aparecerá aquí cuando apruebes la evaluación.</p>'; return; }
  c.innerHTML = `<h3>Constancia de autoevaluación</h3><p class="who">${esc(t.nombre || 'Escribe tu nombre arriba')}</p><p>${t.area ? 'Área: ' + esc(t.area) + '. ' : ''}Protección personal y tareas de alto riesgo: <b>${st.exam.n} de 10</b>, ${st.exam.d}. Estaciones completas: ${IDS.filter(i => st.done[i]).length} de ${IDS.length}.</p>${t.compromiso ? `<p><b>Desde mañana voy a:</b> ${esc(t.compromiso)}</p>` : ''}${t.espera ? `<p>Hoy te espera <b>${esc(t.espera)}</b>. Cuídate para volver.</p>` : ''}<p class="note">No reemplaza las certificaciones, permisos ni entrenamientos que la ley exige para ejecutar tareas de alto riesgo, como el trabajo en alturas.</p><p style="margin-top:16px"><button type="button" id="copiar">Copiar para enviar a Gestión Humana</button></p>`;
  $('#copiar').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(certText()); b.textContent = 'Copiada'; } catch (x) { b.insertAdjacentHTML('afterend', `<textarea rows="8" id="ctexto" aria-label="Texto de la constancia" style="margin-top:12px">${esc(certText())}</textarea>`); b.remove(); $('#ctexto').select(); } };
}

// Ruta y avance
function target(i) { return st.mode === 're' ? (i === 'proteccion' ? '#evaluacion' : '#check-' + i) : '#' + i; }
function paint() {
  const n = IDS.filter(i => st.done[i]).length, re = st.mode === 're';
  $('#barra').style.width = n / IDS.length * 100 + '%';
  $('#avance').textContent = n === IDS.length ? 'Completaste las 11 estaciones' : `${n} de ${IDS.length} estaciones completas`;
  $('#modeText').textContent = re ? 'Ya conoces la casa: responde primero las preguntas de cada estación. Si fallas alguna, repasa solo esa parte.' : 'Recorre cada estación en orden y responde las preguntas del cierre para completarla.';
  for (const li of document.querySelectorAll('.stations li')) { li.classList.toggle('done', !!st.done[li.dataset.st]); li.firstChild.setAttribute('href', target(li.dataset.st)); }
  for (const a of document.querySelectorAll('[data-next]')) a.setAttribute('href', target(a.dataset.next));
  for (const a of document.querySelectorAll('[data-nav]')) a.classList.toggle('done', !!st.done[a.dataset.nav]);
  for (const b of document.querySelectorAll('.modes button')) b.setAttribute('aria-pressed', b.dataset.mode === st.mode);
  cert();
}
document.addEventListener('click', e => { const m = e.target.closest('[data-mode]'); if (m) { st.mode = m.dataset.mode; save(); paint(); } });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.type === 'radio') { st.ans[t.name] = +t.value; save(); if (t.name.startsWith('cl')) clasifica(+t.name.slice(2)); }
  if (t.dataset.eq) { st.ans['eq' + t.dataset.eq] = [...document.querySelectorAll(`[data-eq="${t.dataset.eq}"]:checked`)].map(x => x.value); save(); }
});
for (const id of ['espera', 'pienso', 'compromiso', 'nombre', 'area']) { const f = $('#' + id); f.value = st.txt[id] || ''; f.addEventListener('input', () => { st.txt[id] = f.value; save(); cert(); }); }
let armed = 0;
$('#reset').onclick = e => { if (!armed) { armed = 1; e.target.textContent = 'Toca otra vez para borrar'; setTimeout(() => { armed = 0; e.target.textContent = 'Borrar mi avance'; }, 4000); return; } try { localStorage.removeItem(KEY); } catch (x) {} location.reload(); };

// Mapas y navegación
const dlg = $('#visor');
for (const b of document.querySelectorAll('.zoom')) b.onclick = () => { const i = b.querySelector('img'); $('#visorImg').src = b.dataset.src; $('#visorImg').alt = i.alt; dlg.showModal(); };
$('#cerrar').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
for (const t of document.querySelectorAll('.stack')) { const h = [...t.rows[0].cells].map(c => c.textContent.split(' (')[0]); for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => { c.dataset.l = h[i]; if (!c.firstElementChild || c.childNodes.length > 1) { const s = document.createElement('span'); s.append(...c.childNodes); c.append(s); } }); }
const nav = document.querySelector('.top nav');
const spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) for (const a of nav.children) { const on = a.dataset.nav === e.target.id; a.classList.toggle('on', on); if (on) nav.scrollTo({left: a.offsetLeft - nav.offsetLeft - 40}); } }, {rootMargin: '-30% 0px -65% 0px'});
for (const s of document.querySelectorAll('.st')) spy.observe(s);
paint();
}
