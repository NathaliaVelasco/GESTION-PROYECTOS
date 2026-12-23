{
// Preguntas de cierre por estación: [pregunta, opciones, índice correcto, explicación]
const Q = {
esencia: [
 ['¿A qué Objetivos de Desarrollo Sostenible contribuye nuestra misión?', ['A los objetivos 1 y 5', 'A los objetivos 8 y 9', 'A los objetivos 13 y 14'], 1, 'El 8 habla de trabajo decente y crecimiento económico; el 9, de industria, innovación e infraestructura.'],
 ['El briefing detalla hitos y aspectos no negociables de cada proyecto. ¿A qué pilar del modelo de gestión pertenece?', ['Comunicación', 'Organización', 'Calidad'], 0, 'En Comunicación, las áreas conocen los objetivos del cliente a través del briefing.'],
 ["¿Quiénes crearon Evoforma y en qué año?", ["Andrés Jiménez y Alejandro Guevara, en 2005", "Giomar Uribe y Andrés Jiménez, en 2015", "Alejandro Guevara y Giomar Uribe, en 2005"], 0, "Nació para crear soluciones únicas y personalizadas para cada cliente."],
 ["¿Cuáles son los cinco valores de la marca?", ["Creatividad, pasión, orden, calidad y servicio", "Liderazgo, innovación, equidad, éxito y prestigio", "Responsabilidad, seguridad, equidad, trabajo en equipo y honestidad"], 2, "Los cinco sostienen la forma en que decidimos y actuamos."],
 ["Según su significado, Evoforma es:", ["La forma que cambia con cada cliente", "La imagen que perdura sin perder su esencia", "La fuerza que impulsa las ventas"], 1, "“Evo” refiere a fuerza vital y “forma” a figura o imagen."]],
marca: [
 ['¿Con qué arquetipo nos identificamos como marca?', ['Explorador', 'Cuidador', 'Gobernante'], 2, 'El gobernante o líder representa marcas fuertes, estables, dominantes y estructuradas.'],
 ['Un cliente llama alterado por un cambio de último minuto en el montaje. ¿Qué respuesta refleja nuestra marca?', ['Explicarle que ya es tarde y cerrar la conversación', 'Asumir la situación y resolver con asertividad', 'Prometerle cualquier cosa para que quede tranquilo'], 1, 'Somos una marca capaz de asumir el caos y resolver con asertividad.'],
 ["¿Cómo es la voz con la que nos comunicamos?", ["Sofisticada, fuerte y confiada", "Neutral, técnica y distante", "Divertida, informal y espontánea"], 0, "Actuamos con un sentido natural de autoridad, basado en nuestra trayectoria y experiencia."],
 ["¿Quién creó la teoría de los arquetipos?", ["Craig Nathanson", "Pilar Jericó", "Carl Jung"], 2, "Fue un psicoanalista de origen suizo. Hoy su teoría ayuda a construir la imagen de las marcas."],
 ["¿Qué actitud se espera del equipo para representar la marca?", ["Competencia interna y rapidez", "Liderazgo, corresponsabilidad y escucha activa", "Discreción y distancia con el cliente"], 1, "También transparencia en la información, calidez y amabilidad."]],
talento: [
 ['Priorizar tareas, establecer objetivos y equilibrar el trabajo y el ocio describe:', ['Organización y gestión del tiempo', 'Atención al detalle', 'Inspiración al logro'], 0, 'Es una de las seis capacidades colectivas.'],
 ['¿Qué distingue empoderar de delegar?', ['Supervisar cada paso de la tarea', 'Repartir más tareas en el equipo', 'Transferir poder para decidir'], 2, 'Al empoderar, la persona puede tomar decisiones por sí misma.'],
 ["Cambia el plano a mitad del montaje y ajustas tu forma de trabajar para responder bien. ¿Qué talento muestras?", ["Adaptabilidad", "Visión sostenible", "Ética profesional"], 0, "Es la capacidad de ajustarse a cambios y situaciones imprevistas."],
 ["¿En qué se basa la comunicación asertiva?", ["En hablar poco para evitar conflictos", "En la empatía y la comprensión", "En convencer siempre al otro"], 1, "Se sitúa entre la comunicación pasiva y la agresiva."],
 ["¿Qué caracteriza al autodesarrollo?", ["Esperar a que la empresa programe cursos", "Seguir el ritmo de los demás", "Crecer de forma autónoma y con actitud proactiva"], 2, "Implica pensar y decidir por sí mismo, y tener una visión clara de las metas."]],
etica: [
 ['Un proveedor te ofrece un descuento personal si recomiendas su cotización. ¿Qué haces?', ['Lo acepto si su cotización era la mejor', 'No lo acepto, porque genera un compromiso deshonesto', 'Lo acepto y le cuento después a mi líder'], 1, 'La política antisoborno no permite beneficios que generen compromisos a cambio de manera deshonesta.'],
 ['Tienes una inquietud sobre tu trabajo. ¿Cuál es el primer paso de la ruta?', ['Hablar con mi líder inmediato', 'Escribir directamente a la gerencia', 'Comentarlo en el grupo del equipo'], 0, 'El líder la transmite a Gestión Humana, que activa la ruta.'],
 ["Oyes un rumor sobre un compañero. ¿Qué espera de ti la política cero tolerancia?", ["Que lo cuentes solo a tu equipo cercano", "Que no lo promuevas, porque daña el ambiente laboral", "Que lo confirmes antes de compartirlo"], 1, "Promover conflictos, rumores infundados y discordia está prohibido."],
 ["Quieres usar en un proyecto personal el logo de un cliente. ¿Qué dice la política?", ["Está permitido si das el crédito", "Está permitido si no hay venta", "Está prohibido sin autorización"], 2, "Aplica a marcas, logotipos y activos intangibles de clientes, socios y aliados."],
 ["¿Cómo es la comunicación que se espera de cada colaborador?", ["Asertiva", "Reservada", "Imponente"], 0, "Expresa tus ideas y emociones sin faltar al respeto a los demás."]],
celula: [
 ['¿Cuáles son los procesos misionales?', ['Financiera y Comercial', 'Producción y Gestión Humana', 'Creatividad y Planeación'], 2, 'Financiera y Comercial son estratégicos; Producción y Gestión Humana son complementarios.'],
 ['En la ruta de Creatividad, ¿en qué momento se recibe el brief?', ['Génesis', 'Convergencia', 'Artesanía'], 0, 'Génesis es el kickoff: recibe el brief, definición y entrada creativa.'],
 ["¿Quiénes están en el centro del mapa de relaciones?", ["Los fundadores", "Los clientes", "Los proveedores"], 1, "Todas las áreas se organizan alrededor de los clientes."],
 ["¿Por qué la estructura es circular?", ["Para fomentar la participación equitativa y la transparencia", "Para que cada área trabaje por separado", "Para sumar niveles de aprobación"], 0, "También reduce capas innecesarias de jerarquía y mejora la comunicación."],
 ["¿Qué sucede en Equilibrio, dentro de la ruta Financiera?", ["Se contrata al proveedor", "Se paga según el flujo de caja", "Se compara lo proyectado con lo ejecutado"], 2, "Es el postcosteo o cierre de proyecto."]],
liderazgo: [
 ['¿Cuáles son las tres habilidades del liderazgo humanista?', ['Ordenar, medir y corregir', 'Dirigir, gestionar y entrenar', 'Planear, delegar y evaluar'], 1, 'El líder humanista debe tener las tres.'],
 ['¿Cómo se comprueba que existe un liderazgo humanista?', ['Los seguidores pueden liderarse a sí mismos', 'El líder conoce cada detalle del trabajo', 'El equipo compite por el mejor resultado'], 0, 'Entrenar permite la autoorientación y la independencia.'],
 ["¿Por dónde comienza el liderazgo humanista?", ["Por el conocimiento de los clientes", "Por el control de los resultados", "Por el conocimiento de uno mismo"], 2, "Para liderar bien a los demás, primero hay que saber liderarse."],
 ["¿Qué significa ser un pensador del sistema?", ["Comprender cómo mis acciones afectan a los demás", "Dominar los programas de la empresa", "Diseñar procesos cada vez más complejos"], 0, "Cada acción puede tener consecuencias imprevistas para muchas personas."],
 ["¿Cómo se entienden las promociones en Evoforma?", ["Como una competencia entre compañeros", "Como un paso natural en la trayectoria profesional", "Como un premio que se sortea cada año"], 1, "Buscan la colaboración y se dan al cumplir estándares o alcanzar logros."]],
reglamento: [
 ['¿Con cuánta anticipación se solicita un permiso?', ['Un día', 'Una semana', 'Tres días'], 2, 'El formato se pide en Gestión Humana y lo autoriza tu jefe inmediato.'],
 ['¿Qué días se paga la nómina?', ['Los días 5 y 20', 'Los días 15 y 30', 'El último día del mes'], 0, 'El pago es quincenal, los días 5 y 20 de cada mes.'],
 ["Llegas 8 minutos tarde sin excusa, por primera vez. ¿Qué sigue?", ["Un llamado de atención verbal", "Un memorando", "Un día de suspensión"], 0, "El memorando corresponde a la segunda vez."],
 ["Tienes una incapacidad. ¿Qué soporte debes traer?", ["Una nota firmada por ti", "La fórmula de la droguería", "El de la EPS a la que estás afiliado"], 2, "Además, avisa a tu jefe inmediato o a Gestión Humana."],
 ["¿Cuánto tiempo hay para el almuerzo?", ["Treinta minutos", "Una hora", "Una hora y media"], 1, "Aparte están los refrigerios de quince minutos."]],
convivencia: [
 ['¿Cómo se presenta una queja ante el comité de convivencia?', ['De forma anónima, en un buzón', 'Por escrito, al secretario o secretaria del comité', 'Verbalmente, a cualquier integrante'], 1, 'Así lo pide hoy el procedimiento interno, que está en revisión. Mira el marco legal de esta estación.'],
 ['¿Cuál de estas situaciones no es acoso laboral?', ['Burlarse de la forma de vestir de alguien', 'Comentar en público un hecho íntimo', 'Formular un memorando'], 2, 'Las circulares, los memorandos y los actos para mantener la disciplina no son acoso.'],
 ["Según el procedimiento interno, ¿cuánto tiempo hay para presentar una queja?", ["Hasta 6 meses después de los hechos", "Hasta 1 mes después de los hechos", "Hasta 2 años después de los hechos"], 0, "Este plazo está en revisión: la ley da tres años para las acciones derivadas del acoso laboral."],
 ["¿Quiénes conforman el comité de convivencia?", ["Solo directivos de la empresa", "Representantes de la empresa y de los trabajadores", "Asesores externos y clientes"], 1, "Ambas partes tienen representantes principales y suplentes."],
 ["¿Contra qué ayuda a proteger el comité?", ["Contra los riesgos eléctricos", "Contra los accidentes en montaje", "Contra los riesgos psicosociales, como el estrés y el acoso laboral"], 2, "De los riesgos del ambiente de trabajo se ocupa el COPASST."]],
sst: [
 ['Una caja cae a tu lado. No hiere a nadie ni daña nada. ¿Qué ocurrió?', ['Un incidente de trabajo', 'Un accidente de trabajo', 'Nada que deba reportar'], 0, 'Tiene las mismas causas que un accidente, por eso se comunica siempre.'],
 ['Un compañero se lesiona trabajando. ¿Qué haces primero?', ['Esperar a que termine la jornada', 'Informar de inmediato al jefe, al área de SST o al COPASST', 'Llevarlo a casa para que descanse'], 1, 'Después, la persona encargada de SST llama a la ARL y se coordina el traslado a la IPS.'],
 ["Un cable suelto en el piso es:", ["Un riesgo", "Una enfermedad laboral", "Un peligro"], 2, "Es la fuente con potencial de daño. El riesgo es la probabilidad de que alguien se lesione."],
 ["¿Qué hace el COPASST?", ["Atiende las quejas de acoso laboral", "Promueve la prevención y el control de factores de riesgo", "Calcula la nómina y los descuentos"], 1, "Es el Comité Paritario de Seguridad y Salud en el Trabajo."],
 ["¿Cuál de estos es un peligro biomecánico?", ["La manipulación manual de cargas", "El ruido continuo", "Los gases y vapores"], 0, "También la postura, el esfuerzo y el movimiento repetitivo."]],
proteccion: [
 ["¿Desde qué altura hablamos de trabajo en alturas?", ["Más de 1 metro", "Más de 2 metros", "Más de 5 metros"], 1, "Requiere planificación, equipo de protección y procedimientos."],
 ["Una máquina está apagada y desconectada. ¿Puede causar daño todavía?", ["Sí, puede conservar energía residual", "No, apagada ya es segura", "Solo si es muy antigua"], 0, "La energía puede liberarse sin control durante el mantenimiento."],
 ["Antes de subir a un andamio debes:", ["Subir rápido para reducir el tiempo de exposición", "Pedir que alguien sostenga la base y subir", "Revisar el equipo y la estructura, y seguir el procedimiento"], 2, "Las inspecciones regulares previenen caídas y golpes."],
 ["¿Qué avisa este pictograma?", ["Material frágil", "Peligro grave para la salud", "Zona de primeros auxilios"], 1, "Antes de abrir el envase, consulta a SG-SST.", "pictograma"],
 ["Un compañero va a subir sin arnés porque “es un momentico”. ¿Qué haces?", ["Le pido que suba con cuidado", "Lo dejo, él conoce su trabajo", "Lo detengo y aviso: nada justifica un acto inseguro"], 2, "Eres responsable de tu seguridad y de la de tus compañeros."]],
zonas: [
 ['¿Dónde deben permanecer las maletas durante la jornada?', ['En el puesto de trabajo', 'En la recepción', 'En los casilleros, el 100% del tiempo'], 2, 'Al final de la jornada se efectúa una revisión de implementos.'],
 ["Terminas de almorzar en el comedor. ¿Qué haces?", ["Dejo todo para el personal de aseo", "Dejo mi espacio limpio y ordenado", "Limpio solo si hay fila"], 1, "Así otros también disfrutan del área."],
 ["¿Dónde se desecha el papel higiénico?", ["En la caneca", "En el inodoro", "En el lavamanos"], 0, "Usa una cantidad razonable y evita desperdiciar recursos."],
 ["¿Qué ocurre al final de la jornada con los implementos?", ["Se guardan en el comedor", "Se entregan en recepción", "Se efectúa una revisión"], 2, "Por eso las maletas permanecen en los casilleros."],
 ["Hay contenedores de reciclaje en el comedor. ¿Qué se espera?", ["Usar siempre el más cercano", "Utilizarlos adecuadamente, según el residuo", "Dejarlos para los eventos"], 1, "Separar bien es parte de nuestro compromiso ambiental."]]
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
const EPP = [['casco','Casco'],['tapaoidos','Tapaoídos'],['guantes','Guantes'],['botas','Botas'],['tapabocas','Tapabocas'],['copa','Protector en copa'],['monogafas','Monogafas'],['arnes','Arnés']];
const NEC = [
 ['Montas la cabecera de un stand a 4 metros, sobre un andamio.', ['casco','arnes','botas','guantes'], 'Antes de subir se revisan el arnés, los anclajes y el andamio.'],
 ['Pules la soldadura de una estructura metálica en el taller.', ['monogafas','oido','tapabocas','guantes','botas'], 'Según la tarea, la matriz de EPP puede exigir además careta y ropa de protección.'],
 ['Descargas del camión cajas y estructuras pesadas.', ['guantes','botas','casco'], 'Las manos, los pies y la cabeza son los más expuestos.']];
// Puntos: nueve estaciones de 10 (2 por pregunta) y dos de 5 (1 por pregunta) suman 100
const VAL = i => i === 'marca' || i === 'zonas' ? 1 : 2, MIN = 4, META = 80;
const KEY = 'adn-evoforma-v2', IDS = [...document.querySelectorAll('.stations a[data-id]')].map(a => a.dataset.id), $ = s => document.querySelector(s);
let st = {mode: 'ind', best: {}, first: {}, seen: {}, tal: {}, ans: {}, txt: {}, fecha: ''};
try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || 'null') || {txt: (JSON.parse(localStorage.getItem('adn-evoforma-v1') || '{}').txt || {})}); } catch (e) {}
const pts = i => (st.best[i] || 0) * VAL(i), sum = () => IDS.reduce((n, i) => n + pts(i), 0), ok4 = i => (st.best[i] || 0) >= MIN;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const radios = (id, opts, cls = '') => `<div class="opts ${cls}">${opts.map((o, i) => `<label><input type="radio" id="${id}-${i}" name="${id}" value="${i}"${st.ans[id] === i ? ' checked' : ''}>${o}</label>`).join('')}</div>`;
const field = (id, q, opts, cls, pic) => `<fieldset data-q="${id}"><legend>${q}${pic ? `<img src="img/${pic}.webp" alt="Rombo rojo con una silueta y una estrella blanca en el pecho">` : ''}</legend>${radios(id, opts, cls)}<p class="fb" aria-live="polite"></p></fieldset>`;
const say = (id, ok, t) => { const p = $(`[data-q="${id}"] .fb`); p.className = 'fb ' + (ok ? 'good' : 'bad'); p.innerHTML = t; };

// Cierre de cada estación: cinco preguntas, cuenta el mejor intento
for (const el of document.querySelectorAll('.check')) {
  const s = el.dataset.s;
  el.innerHTML = `<h3>${s === 'proteccion' ? 'Evaluación de la capacitación' : 'Comprueba lo que sabes'}</h3><p>Cinco preguntas, ${VAL(s) > 1 ? VAL(s) + ' puntos' : '1 punto'} cada una. Completas la estación con ${MIN} correctas y puedes repetirla: cuenta tu mejor intento.</p>${Q[s].map((q, i) => field(s + i, q[0], q[1], '', q[4])).join('')}<button type="button" id="ok-${s}">Sumar mis puntos</button><p class="res" aria-live="polite"></p>`;
  $('#ok-' + s).onclick = () => grade(s, el);
  if (st.best[s] != null) result(s, el, st.best[s], true);
}
function result(s, el, n, old) {
  const nx = IDS[IDS.indexOf(s) + 1], go = nx ? `<a href="${target(nx)}" data-next="${nx}">Seguir a la próxima estación</a>` : '<a href="#resultado">Ver mi resultado</a>';
  el.querySelector('.res').innerHTML = `${old ? 'Tu mejor intento: ' : ''}${n * VAL(s)} de ${5 * VAL(s)} puntos. ${ok4(s) ? 'Estación completa. ' + go : `Necesitas ${MIN} respuestas correctas. <a href="#${s}">Repasa la estación</a> e inténtalo de nuevo.`}`;
}
function grade(s, el) {
  const miss = Q[s].findIndex((q, i) => st.ans[s + i] == null);
  if (miss > -1) { el.querySelector('.res').textContent = `Te falta responder la pregunta ${miss + 1}.`; return; }
  let n = 0;
  Q[s].forEach((q, i) => { const id = s + i, ok = st.ans[id] === q[2]; if (ok) n++; say(id, ok, ok ? 'Correcto. ' + q[3] : 'Todavía no. Búscalo en la estación y cambia tu respuesta.'); });
  if (st.first[s] == null) st.first[s] = n;
  st.best[s] = Math.max(n, st.best[s] || 0); st.seen[s] = 1;
  st.fecha = new Date().toLocaleDateString('es-CO', {day: 'numeric', month: 'long', year: 'numeric'});
  save(); result(s, el, n); paint();
}

// Primer reto
$('#clasifica').innerHTML = CASOS.map((c, i) => field('cl' + i, c[0], TAR, 'row')).join('') + '<p class="res" id="r-cl" aria-live="polite"></p>';
function clasifica(i) {
  const a = st.ans['cl' + i]; if (a == null) return;
  const c = CASOS[i], ok = a === c[1];
  say('cl' + i, ok, ok ? 'Correcto. ' + c[2] : 'Todavía no. Vuelve a mirar qué puede causar el daño.');
  const n = CASOS.filter((c, k) => st.ans['cl' + k] === c[1]).length;
  $('#r-cl').textContent = `Situaciones bien clasificadas: ${n} de ${CASOS.length}`;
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

// Resultado y constancia
const lista = () => sum() >= META && ok4('proteccion');
const pri = () => IDS.reduce((n, i) => n + (st.first[i] || 0) * VAL(i), 0);
function certText() {
  return `Constancia de autoevaluación\nADN Evoforma Latam, ${st.mode === 're' ? 'reinducción' : 'inducción'}\nNombre: ${st.txt.nombre || ''}\nÁrea: ${st.txt.area || ''}\nFecha: ${st.fecha}\nPuntaje: ${sum()} de 100 (primer intento: ${pri()})\n${IDS.map(i => `- ${NOM[i]}: ${pts(i)} de ${5 * VAL(i)}`).join('\n')}\nCompromiso: ${st.txt.compromiso || ''}`;
}
function cert() {
  const c = $('#constancia'), t = st.txt, n = sum();
  $('#total').textContent = n;
  if (!lista()) { c.innerHTML = `<h3>Tu constancia</h3><p>${n >= META ? 'Ya tienes el puntaje. Te falta completar la capacitación de protección y alto riesgo.' : `La obtienes con ${META} puntos y la capacitación de protección completa. ${META - n === 1 ? 'Te falta 1 punto' : `Te faltan ${META - n} puntos`}.`}</p>`; return; }
  c.innerHTML = `<h3>Constancia de autoevaluación</h3><p class="who">${esc(t.nombre || 'Escribe tu nombre arriba')}</p><p>${t.area ? 'Área: ' + esc(t.area) + '. ' : ''}<b>${n} de 100 puntos</b>, ${esc(st.fecha)}. En el primer intento de cada estación: ${pri()}.</p>${t.compromiso ? `<p><b>Desde mañana voy a:</b> ${esc(t.compromiso)}</p>` : ''}${t.espera ? `<p>Hoy te espera <b>${esc(t.espera)}</b>. Cuídate para volver.</p>` : ''}<p class="note">No reemplaza las certificaciones, permisos ni entrenamientos que la ley exige para ejecutar tareas de alto riesgo, como el trabajo en alturas.</p><p style="margin-top:16px"><button type="button" id="copiar">Copiar para enviar a Gestión Humana</button></p>`;
  $('#copiar').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(certText()); b.textContent = 'Copiada'; } catch (x) { b.insertAdjacentHTML('afterend', `<textarea rows="8" id="ctexto" aria-label="Texto de la constancia" style="margin-top:12px">${esc(certText())}</textarea>`); b.remove(); $('#ctexto').select(); } };
}

// Ruta y avance
function target(i) { return st.mode === 're' ? '#check-' + i : '#' + i; }
const NOM = Object.fromEntries([...document.querySelectorAll('.stations a[data-id]')].map(a => [a.dataset.id, a.querySelector('b').textContent]));
function paint() {
  const n = IDS.filter(ok4).length, re = st.mode === 're', p = sum();
  $('#barra').style.width = p + '%'; $('#suma').textContent = p;
  $('#avance').textContent = n === IDS.length ? 'Completaste las 11 estaciones' : `${n} de ${IDS.length} estaciones completas`;
  $('#modeText').textContent = re ? 'Ya conoces la casa: responde primero las cinco preguntas de cada estación. Si no llegas a cuatro correctas, repasa solo esa parte.' : 'Recorre cada estación en orden y responde sus cinco preguntas para sumar puntos.';
  for (const li of document.querySelectorAll('.stations li[data-st]')) { const i = li.dataset.st, a = li.firstChild; li.classList.toggle('seen', !!st.seen[i]); li.classList.toggle('done', ok4(i)); a.setAttribute('href', target(i)); a.querySelector('em').textContent = `${pts(i)} de ${5 * VAL(i)} puntos`; }
  for (const a of document.querySelectorAll('[data-next]')) a.setAttribute('href', target(a.dataset.next));
  for (const a of document.querySelectorAll('[data-nav]')) a.classList.toggle('done', ok4(a.dataset.nav));
  for (const b of document.querySelectorAll('.modes button')) b.setAttribute('aria-pressed', b.dataset.mode === st.mode);
  cert();
}
document.addEventListener('click', e => { const m = e.target.closest('[data-mode]'); const c = e.target.closest('.stations a[data-id], [data-next], [data-nav]'); if (c) { st.seen[c.dataset.id || c.dataset.next || c.dataset.nav] = 1; save(); paint(); } if (m) { st.mode = m.dataset.mode; save(); paint(); } });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.type === 'radio') { st.ans[t.name] = +t.value; save(); if (t.name.startsWith('cl')) clasifica(+t.name.slice(2)); }
  if (t.dataset.eq) { st.ans['eq' + t.dataset.eq] = [...document.querySelectorAll(`[data-eq="${t.dataset.eq}"]:checked`)].map(x => x.value); save(); }
});
for (const id of ['espera', 'pienso', 'compromiso', 'nombre', 'area']) { const f = $('#' + id); f.value = st.txt[id] || ''; f.addEventListener('input', () => { st.txt[id] = f.value; save(); cert(); }); }
let armed = 0;
$('#reset').onclick = e => { if (!armed) { armed = 1; e.target.textContent = 'Toca otra vez para borrar'; setTimeout(() => { armed = 0; e.target.textContent = 'Borrar mi avance'; }, 4000); return; } try { localStorage.removeItem(KEY); localStorage.removeItem('adn-evoforma-v1'); } catch (x) {} location.reload(); };

// Talentos y capacidades: cada pieza abre su ficha
const POS = [...document.querySelectorAll('.poster')];
const talPaint = () => { for (const p of POS) { const on = !!st.tal[p.dataset.tal]; p.classList.toggle('seen', on); p.querySelector('em').textContent = on ? 'Explorado ✓' : 'Ábrelo'; } const n = POS.filter(p => st.tal[p.dataset.tal]).length; $('#talN').textContent = n === POS.length ? '¡Exploraste las 14!' : `Has explorado ${n} de ${POS.length}.`; };
const talOpen = id => { for (const d of document.querySelectorAll('dialog.tal[open]')) d.close(); const d = document.getElementById(id); d.showModal(); d.scrollTop = 0; st.tal[id] = 1; save(); talPaint(); };
for (const p of POS) p.onclick = () => talOpen(p.dataset.tal);
for (const d of document.querySelectorAll('dialog.tal')) d.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) talOpen(g.dataset.go); else if (e.target === d || e.target.closest('[data-close]')) d.close(); });
talPaint();

// Mapas y navegación
const dlg = $('#visor');
for (const b of document.querySelectorAll('.zoom')) b.onclick = () => { const i = b.querySelector('img'); $('#visorImg').src = b.dataset.src; $('#visorImg').alt = i.alt; dlg.showModal(); };
$('#cerrar').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
for (const t of document.querySelectorAll('.stack')) { const h = [...t.rows[0].cells].map(c => c.textContent.split(' (')[0]); for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => { c.dataset.l = h[i]; if (!c.firstElementChild || c.childNodes.length > 1) { const s = document.createElement('span'); s.append(...c.childNodes); c.append(s); } }); }
const nav = document.querySelector('.top nav');
const spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) for (const a of nav.children) { const on = a.dataset.nav === e.target.id; a.classList.toggle('on', on); if (on) nav.scrollTo({left: a.offsetLeft - nav.offsetLeft - 40}); } }, {rootMargin: '-30% 0px -65% 0px'});
for (const s of document.querySelectorAll('.st, #direccion')) spy.observe(s);
paint();
}

// Guía del líder: el archivo viaja cifrado y solo lo abre una clave de líder
{
  const $ = s => document.querySelector(s), b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), A = 'AES-GCM', say = t => { $('#rguia').textContent = t; };
  const abre = (k, s) => { const d = b(s); return crypto.subtle.decrypt({name: A, iv: d.slice(0, 12)}, k, d.slice(12)); };
  let files = null, quien = 0; const D = $('#guiaD');
  document.addEventListener('click', e => { const g = e.target.closest('[data-guia]'); if (!g) return; quien = g.dataset.guia; files = null; $('#guiaP').textContent = `Para ti, líder de ${g.dataset.de}.`; $('#clave').value = ''; $('#dguia').hidden = true; say(''); D.showModal(); $('#clave').focus(); });
  $('#xguia').onclick = () => D.close(); D.addEventListener('click', e => { if (e.target === D) D.close(); });
  const carga = () => window.GUIA ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'guia.js?v=2'; s.onload = ok; s.onerror = () => { s.remove(); no(Error('red')); }; document.head.append(s); });
  $('#fguia').onsubmit = async e => {
    e.preventDefault(); const v = $('#clave').value.trim().toUpperCase().replace(/\s/g, ''); $('#dguia').hidden = true; files = null;
    if (!v) return say('Escribe tu clave.');
    $('#bguia').disabled = true; say('Revisando la clave…');
    try {
      await carga(); const w = v.split('-')[1] === quien && GUIA.w[quien]; if (!w) throw 0;
      const p = await crypto.subtle.importKey('raw', new TextEncoder().encode(v), 'PBKDF2', false, ['deriveKey']);
      const k = await crypto.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt: b(w[0]), iterations: GUIA.it}, p, {name: A, length: 256}, false, ['decrypt']);
      const m = await crypto.subtle.importKey('raw', await abre(k, w[1]), A, false, ['decrypt']);
      files = await Promise.all(GUIA.f.map(async f => new Blob([await abre(m, f.d)], {type: f.m}))); $('#clave').value = '';
      $('#dguia').hidden = false; say('Clave correcta. Elige el formato.');
    } catch (x) { say(x && x.message === 'red' ? 'No pudimos cargar la guía. Revisa tu conexión e inténtalo de nuevo.' : 'Esa clave no corresponde a este líder. Revísala o pídela a Gestión Humana.'); }
    $('#bguia').disabled = false;
  };
  const cap = window.claude && claude.use ? claude.use('downloads') : null;
  $('#dguia').onclick = async e => {
    const i = e.target.dataset.g; if (i == null || !files) return; const f = files[i], n = GUIA.f[i].n;
    if (cap) { const d = await cap; try { if (!d) throw 0; await d.save({filename: n, data: f}); say('Guía descargada.'); } catch (x) { say('La descarga no se completó. Inténtalo de nuevo.'); } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); say('Guía descargada.');
  };
}
