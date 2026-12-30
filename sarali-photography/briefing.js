/* Perfilador de necesidades. Cada respuesta se guarda como texto con su clave. */
{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* t: texto, a: área de texto, u: una opción, v: varias opciones. solo: servicios en los que aparece */
const PASOS=[
 {n:'Tus datos',i:'Con esto Sara sabe quién eres y qué buscas. Lo demás lo puedes dejar en blanco si aún no lo sabes.',q:[
  {k:'nombre',p:'Tu nombre',t:'t',r:1,ac:'name'},{k:'telefono',p:'Tu WhatsApp',t:'t',r:1,ac:'tel',tipo:'tel',ej:'Ej.: 300 555 0100'},
  {k:'servicio',p:'¿Qué necesitas?',t:'s',r:1},{k:'fecha',p:'Fecha tentativa',t:'t',tipo:'date'},{k:'lugar',p:'Ciudad',t:'t'}]},
 {n:'Objetivo y uso',q:[
  {k:'uso',e:'Uso de las fotos',p:'¿Para qué se van a usar las imágenes?',t:'v',o:['Redes sociales','Página web','Impresión en gran formato','Prensa','Recuerdo personal'],h:'Define la orientación y la resolución.'},
  {k:'mensaje',e:'Emoción o mensaje',p:'¿Qué emoción o mensaje quieres transmitir?',t:'v',o:['Cercanía','Autoridad corporativa','Alegría','Elegancia'],otro:1},
  {k:'publicacion',e:'Publicación',p:'¿Dónde y cuándo se van a publicar?',t:'a',h:'Cuéntale si hay un lanzamiento o una campaña con fecha.'}]},
 {n:'Estilo y referencias',q:[
  {k:'referencias',e:'Referencias',p:'¿Tienes ejemplos de fotos que te gusten?',t:'a',h:'Pega el enlace de un tablero de Pinterest o de 3 a 5 imágenes. También puedes enviarlas después por WhatsApp.'},
  {k:'evitar',e:'No quiere',p:'¿Hay algún estilo, ángulo o tipo de foto que definitivamente no quieras?',t:'a'},
  {k:'vestuario',e:'Vestuario y colores',p:'¿Qué vestuario o paleta de colores piensas usar?',t:'a'}]},
 {n:'Logística y locación',q:[
  {k:'luz',e:'Tipo de espacio y luz',p:'¿Dónde será la sesión y qué luz hay?',t:'u',o:['Interior con luz natural','Estudio','Exterior','Oficina con luz artificial','Aún no lo sé']},
  {k:'direccion',e:'Locación',p:'¿Cuál es el lugar exacto?',t:'t'},
  {k:'permisos',e:'Permisos o entradas',p:'¿Se necesitan permisos o pagos de entrada para fotografiar allí?',t:'u',o:['Sí','No','No lo sé']},
  {k:'cronograma',e:'Cronograma',p:'¿Cuál es el cronograma?',t:'a',h:'Hora de inicio, momentos que no se pueden perder y hora límite.'},
  {k:'contacto',e:'Contacto ese día',p:'¿Quién será el contacto principal el día de la sesión?',t:'t',h:'Nombre y teléfono.'}]},
 {n:'Personas y dinámica',q:[
  {k:'productos',e:'Cantidad de productos',p:'¿Cuántos productos o referencias se van a fotografiar?',t:'t',solo:['Fotografía producto']},
  {k:'personas',e:'Personas',p:'¿Cuántas personas van a participar?',t:'t',h:'Si solo son productos, déjalo en blanco.'},
  {k:'grupo',e:'Quiénes',p:'¿Quiénes son?',t:'v',o:['Una persona','Equipo de trabajo','Familia','Niños','Mascotas']},
  {k:'clave',e:'Personas clave',p:'¿Hay personas que deban salir obligatoriamente?',t:'a',h:'Directivos, invitados especiales, voceros.'},
  {k:'comodidad',e:'Comodidad ante la cámara',p:'¿Alguien se siente incómodo frente a la cámara o tiene alguna preferencia?',t:'a',h:'Por ejemplo, preferir un perfil o evitar ciertos planos.'}]},
 {n:'Entrega y retoque',q:[
  {k:'rapida',e:'Entrega rápida',p:'¿Necesitas algunas fotos con entrega rápida?',t:'u',o:['Sí, el mismo día','Sí, al día siguiente','No hace falta']},
  {k:'retoque',e:'Nivel de retoque',p:'¿Qué nivel de retoque esperas?',t:'u',o:['Ajuste básico de luz y color','Edición avanzada: piel, eliminar objetos','Que Sara me recomiende']},
  {k:'extra',e:'Algo más',p:'¿Algo más que Sara deba saber?',t:'a'}]},
 {n:'Revisar y enviar',fin:1,q:[]}];
const PREG=PASOS.slice(1).flatMap(p=>p.q.map(q=>({...q,paso:p.n})));
const plano=s=>String(s||'').replace(/\s*\n+\s*/g,' / ').trim();
const fechaTxt=f=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(f||'');return m?`${m[3]}/${m[2]}/${m[1]}`:''};
window.Briefing={
  campos:PREG.map(({k,e,p,paso})=>({k,e,p,paso})),
  /* Muestra un briefing guardado, en HTML ya escapado */
  ver(b){if(!b||typeof b!=='object')return'';const f=PREG.filter(q=>b[q.k]);if(!f.length)return'';
    return `<details class="brief"><summary>Briefing (${f.length} respuestas)</summary><dl>${f.map(q=>`<dt>${esc(q.e)}</dt><dd>${esc(b[q.k])}</dd>`).join('')}</dl></details>`},
  /* Reconoce una línea "Etiqueta: respuesta" de un mensaje pegado */
  linea(l){for(const q of PREG)if(l.toLowerCase().startsWith(q.e.toLowerCase()+':'))return[q.k,l.slice(q.e.length+1).trim()];return null},
  mensaje(d,b){return['Hola Sara, llené el briefing de tu página.','','Nombre: '+d.nombre,'WhatsApp: '+d.telefono,'Servicio: '+d.servicio,d.fecha&&'Fecha: '+fechaTxt(d.fecha),d.lugar&&'Ciudad: '+d.lugar,...PREG.filter(q=>b[q.k]).map(q=>q.e+': '+plano(b[q.k]))].filter((x,i)=>x||i===1).join('\n')}
};

const D=$('briefing'),CL='sarali-briefing';let paso=0,r={},enviado='',ultimo='';
try{r=JSON.parse(localStorage.getItem(CL))||{}}catch{}
const guardar=()=>{try{localStorage.setItem(CL,JSON.stringify(r))}catch{}};
const visibles=p=>p.q.filter(q=>!q.solo||q.solo.includes(r.servicio));
const campo=q=>{const id='b-'+q.k,v=r[q.k]||'',ay=q.h?`<small>${esc(q.h)}</small>`:'';
  if(q.t==='u'||q.t==='v'){const s=v?v.split(', '):[],fuera=s.filter(x=>!q.o.includes(x)).join(', ');
    const sel=q.t==='u'?[v]:s;
    return `<fieldset><legend>${esc(q.p)}${ay}</legend><div class="ops">${q.o.map((o,i)=>`<label><input type="${q.t==='u'?'radio':'checkbox'}" name="${id}" id="${id}-${i}" data-k="${q.k}" value="${esc(o)}"${sel.includes(o)?' checked':''}><span>${esc(o)}</span></label>`).join('')}</div>${q.otro?`<label for="${id}-otro">Otro<input id="${id}-otro" data-k="${q.k}" data-otro value="${esc(fuera)}"></label>`:''}</fieldset>`}
  const c=q.t==='s'?`<select id="${id}" data-k="${q.k}"><option value="">Elige un servicio</option>${window.Sitio.servicios.map(s=>`<option${s===v?' selected':''}>${esc(s)}</option>`).join('')}</select>`
    :q.t==='a'?`<textarea id="${id}" data-k="${q.k}" rows="3" maxlength="1200">${esc(v)}</textarea>`
    :`<input id="${id}" data-k="${q.k}" type="${q.tipo||'text'}" maxlength="200" value="${esc(v)}"${q.ac?` autocomplete="${q.ac}"`:''}${q.ej?` placeholder="${esc(q.ej)}"`:''}>`;
  return `<label for="${id}">${esc(q.p)}${ay}${c}</label>`};
const datos=()=>({nombre:(r.nombre||'').trim(),telefono:(r.telefono||'').trim(),servicio:r.servicio||'',fecha:r.fecha||'',lugar:(r.lugar||'').trim(),idea:''});
const respuestas=()=>Object.fromEntries(PREG.filter(q=>(!q.solo||q.solo.includes(r.servicio))&&(r[q.k]||'').trim()).map(q=>[q.k,r[q.k].trim()]));
const resumen=()=>{const d=datos(),b=respuestas();
  return `<dl class="res">${[['Nombre',d.nombre],['WhatsApp',d.telefono],['Servicio',d.servicio],['Fecha',fechaTxt(d.fecha)],['Ciudad',d.lugar],...PREG.filter(q=>b[q.k]).map(q=>[q.e,b[q.k]])].filter(x=>x[1]).map(([a,v])=>`<dt>${esc(a)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<label class="casilla" for="b-autoriza"><input type="checkbox" id="b-autoriza"><span>Autorizo a SaraLi Photography a guardar estos datos para responder mi solicitud.</span></label>`};
const pintar=(foco=true)=>{const p=PASOS[paso];
  $('b-pasos').innerHTML=PASOS.map((x,i)=>`<li><button type="button" data-ir="${i}"${i===paso?' aria-current="step"':''}>${esc(x.n)}</button></li>`).join('');
  $('b-cuenta').textContent=`Paso ${paso+1} de ${PASOS.length}`;$('b-barra').style.width=(paso+1)/PASOS.length*100+'%';
  $('b-titulo').textContent=p.n;$('b-intro').textContent=p.fin?'Revisa tus respuestas. Al enviarlo se abre WhatsApp con el briefing escrito para Sara.':p.i||'Todas las preguntas de este paso son opcionales.';
  $('b-campos').innerHTML=p.fin?resumen():visibles(p).map(campo).join('');
  $('b-aviso').textContent='';$('b-atras').hidden=!paso;$('b-sigue').hidden=!!p.fin;$('b-enviar').hidden=!p.fin;$('b-listo').hidden=true;
  if(p.fin)$('b-enviar').href='https://wa.me/573192485738?text='+encodeURIComponent(window.Briefing.mensaje(datos(),respuestas()));
  D.querySelector('.b-cuerpo').scrollTop=0;if(foco)$('b-titulo').focus()};
const faltan=()=>['nombre','telefono','servicio'].filter(k=>!(r[k]||'').trim()||(k==='telefono'&&r[k].replace(/\D/g,'').length<7));
const exigir=()=>{const f=faltan();if(!f.length)return true;if(paso){paso=0;pintar(false)}
  f.forEach(k=>$('b-'+k).setAttribute('aria-invalid','true'));$('b-aviso').textContent='Completa los campos marcados para que Sara pueda responderte.';$('b-'+f[0]).focus();return false};
const ir=n=>{if(n>0&&!exigir())return;paso=Math.max(0,Math.min(PASOS.length-1,n));pintar()};
$('b-campos').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;e.target.removeAttribute('aria-invalid');
  const g=[...$('b-campos').querySelectorAll(`[data-k="${k}"]`)];
  r[k]=g.length===1?e.target.value:g.filter(x=>'otro'in x.dataset?x.value.trim():x.checked).map(x=>x.value.trim()).join(', ');guardar()});
$('b-pasos').onclick=e=>{const b=e.target.closest('button');if(b)ir(+b.dataset.ir)};
$('b-atras').onclick=()=>ir(paso-1);
$('b-form').onsubmit=e=>{e.preventDefault();if(!PASOS[paso].fin)ir(paso+1)};
$('b-enviar').onclick=e=>{if(!exigir()){e.preventDefault();return}
  if(!$('b-autoriza').checked){e.preventDefault();$('b-aviso').textContent='Marca la autorización para poder enviar tus datos.';$('b-autoriza').focus();return}
  $('b-aviso').textContent='';const d=datos(),b=respuestas();ultimo=window.Briefing.mensaje(d,b);$('b-listo').hidden=false;
  if(enviado===ultimo)return;enviado=ultimo;
  const dice=t=>{$('b-recibido').textContent=t},p=window.Sitio.enviar({...d,briefing:b});
  dice(p?'Enviando tu briefing…':'Tu briefing quedó escrito en WhatsApp. Envíalo desde allí para que Sara lo reciba.');
  p?.then(()=>dice('Sara ya recibió tu briefing. También quedó escrito en WhatsApp para seguir la conversación.'),()=>{enviado='';dice('No pudimos registrarlo. Envíalo por WhatsApp para que Sara lo reciba.')});
  $('b-listo').scrollIntoView({block:'nearest'})};
$('b-copiar').onclick=async()=>{try{await navigator.clipboard.writeText(ultimo);$('b-copiar').textContent='Briefing copiado'}catch{$('b-copiar').textContent='No se pudo copiar'}};
$('b-borrar').onclick=()=>{const b=$('b-borrar');if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toca otra vez para borrar';return}delete b.dataset.ok;b.textContent='Empezar de nuevo';r={};paso=0;enviado='';try{localStorage.removeItem(CL)}catch{}pintar()};
const abrir=serv=>{if(D.open)return;for(const d of document.querySelectorAll('dialog[open]'))d.close();const s=$('servicio').value;if(serv)r.servicio=serv;else if(s&&!r.servicio)r.servicio=s;pintar(false);D.showModal();$('b-titulo').focus()};
$('b-x').onclick=()=>D.close();D.addEventListener('close',()=>{if(location.hash==='#briefing')location.hash='#inicio'});
document.addEventListener('click',e=>{const a=e.target.closest('[data-briefing]');if(a){e.preventDefault();abrir(a.dataset.briefing)}});
const porEnlace=()=>{if(location.hash==='#briefing')abrir()};
addEventListener('hashchange',porEnlace);addEventListener('load',porEnlace);
}
