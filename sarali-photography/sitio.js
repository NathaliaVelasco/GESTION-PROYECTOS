{
const WA='573192485738';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SERV={edicion:'Edición & Retoque',producto:'Fotografía producto',escenarios:'Construcción de escenarios',bodas:'Bodas',moda:'Fotografía de moda',eventos:'Reportería y eventos',retrato:'Retrato',otros:'Otros'};
const ESTADOS=['Nueva','En conversación','Agendada','Entregada','Descartada'];
const CAT=[
{"id":"inge","t":"Inge Falter, edición y retoque","y":"2026","s":"edicion","url":"image-editing-retouch-project-inge-falter","d":1,"f":[[865,1300],[865,1300],[865,1300],[865,1300],[865,1300],[1110,675],[1200,415],[1200,798]]},
{"id":"denim","t":"OFFCORSS, Denim 2022","y":"2025","s":"producto","url":"offcorss-denim-2022","d":1,"f":[[867,1300],[867,1300],[867,1300],[890,1300],[867,1300],[867,1300],[867,1300],[867,1300]]},
{"id":"sana","t":"Sana Cuchara","y":"2025","s":"producto","url":"sana-cuchara-fotoproducto","d":1,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[1200,800],[867,1300]]},
{"id":"cuidado","t":"OFFCORSS, Cuidado Personal 2019","y":"2025","s":"producto","url":"offcorss-cuidado-personal-2019","d":0,"f":[[1200,800],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[1200,800]]},
{"id":"life","t":"OFFCORSS, producto “Life Style”","y":"2025","s":"producto","url":"offcorss-producto-life-style","d":0,"f":[[1200,1200],[867,1300],[1040,1300],[867,1300],[867,1300],[867,1300],[1040,1300],[1100,1300]]},
{"id":"ecom","t":"OFFCORSS, e-commerce","y":"2025","s":"producto","url":"ecommerce-offcorss","d":0,"f":[[708,728],[707,644],[1200,1200],[1200,1200]]},
{"id":"estudio","t":"Producción publicitaria y foto en estudio","y":"2014","s":"producto","url":"produccion-publicitaria-y-foto-en-estudio","d":0,"f":[[600,1024],[643,1024],[680,1024],[1024,664],[863,1300],[863,1300]]},
{"id":"frank","t":"Dr. Frankenstein’s studio","y":"2026","s":"escenarios","url":"dr-frankensteins-studio","d":1,"f":[[868,1300],[1200,801],[868,1300],[1200,801],[1200,801],[822,402],[825,417]]},
{"id":"pop","t":"Colombian real pop art","y":"2026","s":"escenarios","url":"colombian-real-pop-art","d":1,"f":[[867,1300],[867,1300],[1200,800],[867,1300],[708,335],[426,410],[975,1300],[941,467]]},
{"id":"marcela","t":"Marcela & Domingo","y":"2026","s":"bodas","url":"marcela-domingo","d":1,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300]]},
{"id":"boda14","t":"Reportería de boda","y":"2014","s":"bodas","url":"wedding-photojournalism","d":0,"f":[[867,1300],[1200,798],[867,1300],[678,1024],[678,1024],[1200,798],[1200,798],[678,1024]]},
{"id":"rare1","t":"RARE RUN, 1era cápsula","y":"2025","s":"moda","url":"rare-run-1era-capsula","d":1,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[1200,800],[867,1300],[1200,800]]},
{"id":"rare2","t":"RARE RUN, 2da cápsula","y":"2025","s":"moda","url":"rare-run-2da-capsula","d":0,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[1200,800],[1200,800]]},
{"id":"communion","t":"Communion Store","y":"2016","s":"moda","url":"communion-store","d":0,"f":[[870,1300],[602,900],[870,1300],[1200,803],[870,1300],[871,1300]]},
{"id":"simulacro","t":"RARE RUN, Simulacro 2024","y":"2025","s":"eventos","url":"rare-run-simulacro-2024","d":1,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[867,1300],[1200,800],[867,1300],[1200,800]]},
{"id":"zoe","t":"Zoé Unplugged","y":"2015","s":"eventos","url":"zoe-unplugged","d":0,"f":[[1015,1300],[1200,1268],[1200,1074],[1200,911],[1020,1300],[1200,729],[1200,1111],[1200,574]]},
{"id":"corferias","t":"Corferias","y":"2014","s":"eventos","url":"corferias","d":0,"f":[[1200,800],[1200,803],[1200,800],[1200,800],[1200,800],[1200,800]]},
{"id":"brujula","t":"Revista institucional La Brújula","y":"2014","s":"eventos","url":"revista-institucional-la-brujula","d":0,"f":[[820,1024],[1024,997],[865,1300],[1024,483],[867,1300]]},
{"id":"andres","t":"Andrés","y":"2018","s":"retrato","url":"andres","d":1,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[1200,800]]},
{"id":"daniel","t":"Daniel","y":"2025","s":"retrato","url":"daniel","d":0,"f":[[870,1300],[870,1300],[870,1300],[1200,1202]]},
{"id":"alex","t":"Alex","y":"2018","s":"retrato","url":"alex","d":0,"f":[[867,1300],[1200,800],[867,1300],[867,1300]]},
{"id":"camila","t":"Camila","y":"2015","s":"retrato","url":"camila","d":0,"f":[[867,1300],[867,1300],[867,1300],[867,1300],[1200,800],[867,1300]]},
{"id":"karla","t":"Karla","y":"2015","s":"retrato","url":"karla","d":0,"f":[[870,1300],[870,1300],[870,1300],[870,1300],[929,1300],[1200,857]]},
{"id":"natalia","t":"Natalia","y":"2015","s":"retrato","url":"natalia","d":0,"f":[[870,1300],[1200,803],[870,1300],[1181,791],[871,1300],[871,1300]]},
{"id":"ninas","t":"Las niñas grandes no lloran","y":"2014","s":"retrato","url":"las-ninas-grandes-no-lloran","d":0,"f":[[867,1300],[867,1300],[1200,800],[1200,800],[867,1300],[1200,800]]},
{"id":"sky","t":"If you look up to the sky","y":"2018","s":"otros","url":"if-you-look-up-to-the-sky","d":0,"f":[[871,1300],[870,1300],[871,1300],[870,1300],[1200,803],[870,1300]]},
{"id":"food","t":"Food textures","y":"2020","s":"otros","url":"food-textures","d":0,"f":[[870,1300],[870,1300],[1200,803],[1200,803],[1200,803]]},
{"id":"nosub","t":"No Subjects","y":"2018","s":"otros","url":"no-subjects","d":0,"f":[[870,1300],[870,1300],[870,1300],[870,1300],[871,1300],[870,1300]]},
{"id":"cabify","t":"Cabify Colombia","y":"2016","s":"otros","url":"cabify-colombia","d":0,"f":[[1200,800],[1200,800],[1200,800],[1200,800],[1200,800]]},
{"id":"mm35","t":"35 mm","y":"2015","s":"otros","url":"35-mm","d":0,"f":[[878,1300],[1200,811],[1200,811],[878,1300],[1200,811]]},
{"id":"sunset","t":"Searching for sunsets","y":"2015","s":"otros","url":"searching-for-sunsets","d":0,"f":[[640,640],[640,640],[640,640],[640,640],[640,640]]}
];

/* Álbum */
const opciones='<option value="">Elige un servicio</option>'+Object.values(SERV).map(n=>`<option>${esc(n)}</option>`).join('');
$('servicio').innerHTML=opciones;$('ag-servicio').innerHTML=opciones;
const elegir=s=>{if(s&&SERV[s]){$('servicio').value=SERV[s];armar()}};
const chica=matchMedia('(max-width:699px)'),quieta=matchMedia('(prefers-reduced-motion:reduce)');
const foto=(p,i)=>{const[w,h]=p.f[i];return `<button type="button" class="copia" data-foto="${p.id}/${i}" style="--k:${(w/h).toFixed(4)}" aria-label="Ampliar ${esc(p.t)}, foto ${i+1}"><img src="fotos/${p.id}-${i}.jpg" alt="" draggable="false"></button>`};
const hojaFotos=(p,g)=>`<div class="fotos ${g.length<2?'':p.f[g[0]][0]>p.f[g[0]][1]?'dos':'par'}">${g.map(i=>foto(p,i)).join('')}</div>`;
const intro='<h1>SaraLi<br>Photography</h1><p class="nombre">Sara Patiño</p><p class="gris">Fotógrafa, editora de fotografía y project manager creativa. Medellín, Colombia.</p><p class="acciones"><button type="button" class="boton" data-paso="1">Abrir el álbum</button><a class="linea" href="#briefing" data-briefing>Hacer el briefing</a></p>';
const portada='<img src="fotos/portada.jpg" draggable="false" alt="Jean azul doblado sobre una silla plegable gris, en estudio">';
const indice='<ul class="indice">'+Object.entries(SERV).map(([k,n])=>`<li><button type="button" data-ir="${k}">${esc(n)}</button></li>`).join('')+'</ul>';
/* Agrupa las fotos en páginas; cada proyecto ocupa pliegos completos: título a la izquierda, foto a la derecha */
const agrupar=p=>{const hz=i=>p.f[i][0]>p.f[i][1],r=[];let i=1;
  while(i<p.f.length){if(hz(i)&&i+1<p.f.length&&hz(i+1)){r.push([i,i+1]);i+=2}else r.push([i++])}
  if(r.length%2){const d=r.findIndex(g=>g.length>1);
    if(d>=0)r.splice(d,1,[r[d][0]],[r[d][1]]);
    else{const s=r.findIndex((g,n)=>n+1<r.length&&!hz(g[0])&&!hz(r[n+1][0]));if(s>=0)r.splice(s,2,[...r[s],...r[s+1]]);else r.pop()}}
  return r};
const hacerPaginas=()=>{const m=chica.matches,L=[];
  if(m)L.push({c:'inicio-m',h:portada+`<div class="texto">${intro}</div>`},{h:indice});
  else L.push({c:'plena',h:portada},{h:`<div class="texto">${intro}</div>`},{h:indice},{c:'plena',h:'<img src="fotos/andres-0.jpg" draggable="false" alt="Retrato de estudio en blanco y negro">'});
  for(const s in SERV)for(const p of CAT.filter(x=>x.s===s)){
    L.push({s,h:`<div class="texto"><p class="gris">${esc(SERV[s])}</p><h2>${esc(p.t)}</h2><p class="gris">${p.y}</p><p class="acciones"><a class="boton hueco" href="#solicitud" data-pedir="${s}">Quiero algo así</a></p></div>`},{s,h:hojaFotos(p,[0])});
    for(const g of agrupar(p))L.push({s,h:hojaFotos(p,g)})}
  if(m)L.push({c:'inicio-m',h:'<img src="fotos/sara.jpg" draggable="false" alt="Retrato de Sara Patiño"><div class="texto"><h2>¿La próxima página es la tuya?</h2><p class="acciones"><a class="boton" href="#solicitud">Pedir una sesión</a></p></div>'});
  else L.push({c:'plena',h:'<img src="fotos/sara.jpg" draggable="false" alt="Retrato de Sara Patiño">'},{h:'<div class="texto"><h2>¿La próxima página es la tuya?</h2><p class="acciones"><a class="boton" href="#solicitud">Pedir una sesión</a></p></div>'});
  return L};
const libro=$('libro');
let paginas=[],nodos=[],en=0,giro=null; /* en: índice de la primera página visible */
const paso=()=>chica.matches?1:2;
const nodo=i=>{if(!paginas[i])return null;return nodos[i]??=(()=>{const d=document.createElement('div');d.className='pagina '+(paginas[i].c||'');d.innerHTML=paginas[i].h;return d})()};
const poner=(caja,i)=>{const n=nodo(i);n?caja.replaceChildren(n):caja.replaceChildren()};
libro.innerHTML='<div class="lado-p izq"></div><div class="lado-p der"></div>';
const[izq,der]=libro.children;
const cubrir=()=>{if(paso()===1)poner(der,en);else{poner(izq,en);poner(der,en+1)}
  const s=paginas[en]?.s,n=paso();
  $('pag').textContent=`${en/n+1} de ${Math.ceil(paginas.length/n)}`;
  $('antes').disabled=en===0;$('sigue').disabled=en+n>=paginas.length;
  for(const b of $('servicios').children){const si=b.dataset.ir===s;b.setAttribute('aria-current',si);if(si){const c=$('servicios');c.scrollTo({left:b.offsetLeft-c.offsetLeft-c.clientWidth/2+b.offsetWidth/2})}}
  marcar();ambientar();
  for(let i=en-n;i<en+3*n;i++)nodo(i)};
/* Un giro tiene avance 0..1; la hoja va de 0 a -180 grados al avanzar y al revés al volver */
const empezar=destino=>{if(giro||destino===en||destino<0||destino>=paginas.length)return null;
  const ade=destino>en,uno=paso()===1,h=document.createElement('div');h.id='hoja';h.innerHTML='<div class="frente"></div><div class="rev"></div>';
  const[f,r]=h.children;
  h.style.cssText=uno?'left:0;transform-origin:left':'left:50%;transform-origin:left';
  if(uno){if(ade){poner(f,en);poner(der,destino)}else poner(f,destino)}
  else if(ade){poner(f,en+1);poner(r,destino);poner(der,destino+1)}
  else{poner(f,destino+1);poner(r,en);poner(izq,destino)}
  libro.append(h);giro={h,ade,destino,a:0};avance(0);return giro};
const avance=a=>{giro.a=a;const g=giro.ade?a:1-a;giro.h.style.transform=`rotateY(${-180*g}deg)`;giro.h.style.setProperty('--s',(Math.sin(g*Math.PI)*.45).toFixed(3))};
const soltar=(completa,ms=750)=>{const g=giro,de=g.a,a=completa?1:0,t0=performance.now(),dur=quieta.matches?0:ms*Math.max(.35,Math.abs(a-de));g.suelta=true;
  const cuadro=t=>{const k=dur?Math.min(1,Math.max(0,(t-t0)/dur)):1,e=k<.5?2*k*k:1-((2-2*k)**2)/2;avance(de+(a-de)*e);
    if(k<1)requestAnimationFrame(cuadro);else{if(completa)en=g.destino;giro=null;cubrir();g.h.remove()}};
  requestAnimationFrame(cuadro)};
const ir=d=>{if(empezar(d))soltar(true)};
const pasar=n=>ir(en+n*paso());
const irServicio=s=>ir(paginas.findIndex(p=>p.s===s));
$('servicios').innerHTML=Object.entries(SERV).map(([k,n])=>`<button type="button" data-ir="${k}">${esc(n)}</button>`).join('');
$('servicios').onclick=e=>{const b=e.target.closest('button');if(b)irServicio(b.dataset.ir)};
$('antes').onclick=()=>pasar(-1);$('sigue').onclick=()=>pasar(1);
for(const x of document.querySelectorAll('.menu a'))x.addEventListener('click',()=>{if($('menu-m').open)$('menu-m').close();if(x.dataset.sec==='inicio')ir(0)});
$('abrir-menu').onclick=()=>$('menu-m').showModal();$('cerrar-menu').onclick=()=>$('menu-m').close();
let seccion='inicio';
const marcar=()=>{const s=seccion;for(const x of document.querySelectorAll('.menu [data-sec]'))x.dataset.sec===s?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')};
const alBajar=()=>{const y=scrollY+innerHeight*.45;seccion=['solicitud','sara','paquetes','inicio'].find(i=>$(i).offsetTop<=y)||'inicio';document.querySelector('#sitio>header').classList.toggle('bajo',scrollY>20);marcar()};
addEventListener('scroll',alBajar,{passive:true});
/* Luz de fondo: la foto abierta, reducida a unos pocos puntos y estirada */
const ambientar=()=>{const im=libro.querySelector('.der img')||libro.querySelector('.izq img');if(!im)return;const p=()=>{const k=$('ambiente').getContext('2d');k.drawImage(im,0,im.naturalHeight*.1,im.naturalWidth,im.naturalHeight*.6,0,0,24,15)};im.complete&&im.naturalWidth?p():im.addEventListener('load',p,{once:true})};
libro.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pasar(e.key==='ArrowRight'?1:-1)}};
let toque=null,arrastro=false;
libro.onpointerdown=e=>{arrastro=false;if(e.button||giro)return;toque={x:e.clientX,id:e.pointerId}};
libro.onpointermove=e=>{if(!toque||e.pointerId!==toque.id)return;const dx=e.clientX-toque.x;
  if(!toque.g){if(Math.abs(dx)<9)return;arrastro=true;toque.g=empezar(en+(dx<0?1:-1)*paso());if(!toque.g){toque=null;return}libro.setPointerCapture(e.pointerId)}
  const a=(toque.g.ade?-dx:dx)/(libro.clientWidth*.8);avance(Math.min(1,Math.max(0,a)))};
const fin=e=>{const t=toque;toque=null;if(t?.g&&giro===t.g&&!giro.suelta)soltar(e.type==='pointerup'&&giro.a>.16)};
libro.onpointerup=fin;libro.onpointercancel=fin;
libro.addEventListener('click',e=>{if(arrastro){arrastro=false;e.preventDefault();return}
  const x=e.target.closest('[data-foto],[data-ir],[data-paso],[data-pedir]');if(!x)return;const d=x.dataset;
  if(d.foto){const[id,i]=d.foto.split('/');ampliar(id,+i)}else if(d.ir)irServicio(d.ir);else if(d.paso)pasar(1);else elegir(d.pedir)});
const armarLibro=()=>{const s=paginas[en]?.s;paginas=hacerPaginas();nodos=[];en=s?Math.max(0,paginas.findIndex(p=>p.s===s)):0;cubrir()};
chica.addEventListener('change',()=>{giro?.h.remove();giro=null;armarLibro()});

/* Galería */
const G=$('galeria'),S=$('g-s');let actual;
const pos=()=>Math.round(S.scrollLeft/S.clientWidth)||0;
const contar=()=>{$('g-c').textContent=`${pos()+1} de ${actual.f.length}`};
const mover=d=>{const n=actual.f.length;S.scrollTo({left:((pos()+d+n)%n)*S.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const ampliar=(id,i)=>{actual=CAT.find(p=>p.id===id);
  $('g-t').textContent=actual.t;$('g-n').textContent=`${SERV[actual.s]}, ${actual.y}`;
  $('g-u').href='https://saraliphotography.myportfolio.com/'+actual.url;
  S.innerHTML=actual.f.map(([w,h],n)=>`<figure><img src="fotos/${actual.id}-${n}.jpg" width="${w}" height="${h}" ${Math.abs(n-i)>1?'loading="lazy"':''} alt="${esc(actual.t)}, foto ${n+1}"></figure>`).join('');
  G.showModal();S.scrollLeft=i*S.clientWidth;contar();S.focus()};
S.onscroll=()=>actual&&contar();
$('g-a').onclick=()=>mover(-1);$('g-d').onclick=()=>mover(1);$('g-x').onclick=()=>G.close();
G.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();mover(e.key==='ArrowLeft'?-1:1)}};
$('g-p').onclick=()=>{elegir(actual.s);G.close()};

/* Solicitud */
const CAMPOS=['nombre','telefono','servicio','fecha','lugar','idea'];
const leer=(pre='')=>Object.fromEntries(CAMPOS.map(c=>[c,$(pre+c).value.trim()]));
const fechaTxt=f=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(f||'');return m?`${m[3]}/${m[2]}/${m[1]}`:''};
const mensaje=d=>['Hola Sara, vi tu página y quiero pedir una sesión.','','Nombre: '+d.nombre,'WhatsApp: '+d.telefono,'Servicio: '+d.servicio,d.fecha&&'Fecha: '+fechaTxt(d.fecha),d.lugar&&'Lugar: '+d.lugar,'Idea: '+d.idea].filter((x,i)=>x||i===1).join('\n');
window.Sitio={servicios:Object.values(SERV),enviar:d=>col?crear(d):null};
const armar=()=>{$('enviar').href=`https://wa.me/${WA}?text=${encodeURIComponent(mensaje(leer()))}`};
$('form').oninput=e=>{e.target.removeAttribute('aria-invalid');$('aviso').textContent='';$('listo').hidden=true;armar()};
$('form').onsubmit=e=>{e.preventDefault();$('enviar').click()};
let guardado='';
$('enviar').onclick=e=>{
  const d=leer(),falta=['nombre','telefono','servicio','idea'].filter(c=>!d[c]);
  if(!falta.includes('telefono')&&d.telefono.replace(/\D/g,'').length<7)falta.push('telefono');
  if(falta.length){e.preventDefault();falta.forEach(c=>$(c).setAttribute('aria-invalid','true'));
    $('aviso').textContent='Revisa los campos marcados para que Sara pueda responderte.';$(falta[0]).focus();return}
  armar();$('listo').hidden=false;
  const m=mensaje(d);if(col&&guardado!==m){guardado=m;crear(d).catch(()=>{guardado=''})}
};
$('copiar').onclick=async()=>{try{await navigator.clipboard.writeText(mensaje(leer()));$('copiar').textContent='Mensaje copiado'}catch{$('copiar').textContent='No se pudo copiar'}};
armar();armarLibro();alBajar();

/* Panel: solo lo abre quien puede editar la página */
let col=null,filas=[],ver='',conectado=false;
const crear=d=>col.doc(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).set({...d,estado:'Nueva',notas:'',creada:new Date().toISOString()});
const aviso=t=>{$('estado-panel').textContent=t;$('estado-panel').hidden=!t};
const tel=t=>{let n=String(t||'').replace(/\D/g,'');return n.length===10?'57'+n:n};
const cuando=s=>{const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'})};
const tarjeta=s=>{const n=tel(s.telefono);
  const dat=[s.servicio,s.fecha&&'para el '+fechaTxt(s.fecha),s.lugar].filter(Boolean).join(', ');
  return `<article class="sol" data-id="${esc(s.id)}"><div><h3>${esc(s.nombre||'Sin nombre')}</h3><p class="dat">${esc(dat)}</p>${s.idea?`<p>${esc(s.idea)}</p>`:''}${Briefing.ver(s.briefing)}<p class="dat">Recibida el ${esc(cuando(s.creada))}</p>
<div class="fila">${n?`<a class="boton" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent(`Hola ${s.nombre||''}, soy Sara, de SaraLi Photography. Recibí tu solicitud.`)}">Escribir a ${esc(s.telefono)}</a>`:''}<button type="button" class="txt" data-borrar>Eliminar</button></div></div>
<div class="lado"><label>Estado<select data-c="estado">${ESTADOS.map(e=>`<option${e===s.estado?' selected':''}>${e}</option>`).join('')}</select></label>
<label>Fecha de la sesión<input type="date" data-c="fecha" value="${esc(s.fecha)}"></label>
<label>Notas de Sara<textarea rows="3" data-c="notas">${esc(s.notas)}</textarea></label></div></article>`};
const listar=()=>{
  const q=$('buscar').value.trim().toLowerCase();
  $('estados').innerHTML=['',...ESTADOS].map(e=>`<button type="button" data-e="${e}" aria-pressed="${e===ver}">${e||'Todas'} (${e?filas.filter(f=>f.estado===e).length:filas.length})</button>`).join('');
  if($('lista').contains(document.activeElement)&&/TEXTAREA|INPUT/.test(document.activeElement.tagName))return;
  const r=filas.filter(f=>(!ver||f.estado===ver)&&(!q||[f.nombre,f.servicio,f.lugar,f.idea,...Object.values(f.briefing||{})].join(' ').toLowerCase().includes(q)));
  $('lista').innerHTML=r.length?r.map(tarjeta).join(''):filas.length?'<p class="vacio">Ninguna solicitud coincide con esta búsqueda.</p>':'<div class="vacio"><h2>Aún no hay solicitudes</h2><p>Cuando llegue un mensaje de la página al WhatsApp, toca “Agregar solicitud” y pégalo. Los datos se llenan solos y desde aquí se sigue cada sesión hasta la entrega.</p></div>';
};
$('buscar').oninput=listar;
$('estados').onclick=e=>{const b=e.target.closest('button');if(b){ver=b.dataset.e;listar()}};
$('lista').addEventListener('focusout',()=>setTimeout(listar,0));
$('lista').addEventListener('change',async e=>{const c=e.target.dataset.c;if(!c)return;const id=e.target.closest('.sol').dataset.id,f=filas.find(x=>x.id===id),valor=e.target.value;
  if(f)f[c]=valor;
  try{await col.doc(id).update({[c]:valor});aviso('')}catch{aviso('No se pudo guardar el último cambio. Inténtalo de nuevo.')}
  listar()});
$('lista').addEventListener('click',async e=>{const b=e.target.closest('[data-borrar]');if(!b)return;
  if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toca otra vez para eliminar';return}
  try{await col.doc(b.closest('.sol').dataset.id).delete()}catch{aviso('No se pudo eliminar. Inténtalo de nuevo.')}});

const interpretar=t=>{const o={},re=/^\s*(Nombre|WhatsApp|Servicio|Fecha|Lugar|Ciudad|Idea)\s*:\s*/i;let k='';
  for(const l of t.split('\n')){const m=k==='idea'?null:re.exec(l);
    if(m){k=m[1].toLowerCase();if(k==='whatsapp')k='telefono';if(k==='ciudad')k='lugar';o[k]=l.slice(m[0].length).trim()}else if(k==='idea')o.idea+='\n'+l;else{const b=Briefing.linea(l);if(b)(o.briefing??={})[b[0]]=b[1]}}
  const f=/^(\d\d)\/(\d\d)\/(\d{4})$/.exec(o.fecha||'');o.fecha=f?`${f[3]}-${f[2]}-${f[1]}`:'';
  if(!Object.values(SERV).includes(o.servicio))delete o.servicio;return o};
let agBrief=null;
$('ag-pegar').oninput=e=>{const o=interpretar(e.target.value);agBrief=o.briefing||null;$('ag-aviso').textContent='';$('ag-brief').textContent=agBrief?`El mensaje trae un briefing con ${Object.keys(agBrief).length} respuestas. Se guardará completo.`:'';for(const c of CAMPOS)if(o[c])$('ag-'+c).value=o[c].trim()};
$('nueva').onclick=()=>{if(col)$('agregar').showModal()};
$('ag-x').onclick=()=>$('agregar').close();
$('form-ag').onsubmit=async e=>{e.preventDefault();const d=leer('ag-');
  if(!d.nombre){$('ag-aviso').textContent='Escribe al menos el nombre.';$('ag-nombre').focus();return}
  try{await crear(agBrief?{...d,briefing:agBrief}:d);$('form-ag').reset();agBrief=null;$('ag-brief').textContent='';$('ag-aviso').textContent='';$('agregar').close()}catch{$('ag-aviso').textContent='No se pudo guardar. Inténtalo de nuevo.'}};

const mostrar=()=>{const p=location.hash==='#panel';$('panel').hidden=!p;$('sitio').hidden=p;
  if(p)scrollTo(0,0);else if(location.hash.length>1)$(location.hash.slice(1))?.scrollIntoView()};
addEventListener('hashchange',mostrar);
if(location.hash==='#panel')mostrar();

(async()=>{
  const usar=n=>window.claude?.use?window.claude.use(n).catch(()=>null):null;
  const user=await usar('user');
  if(!((await user?.canEdit?.())??false)){aviso('Este panel es privado. Solo puede abrirlo quien administra la página.');$('nueva').hidden=true;return}
  $('ir-panel').hidden=false;
  const db=await usar('db');
  if(!db){aviso('No se pudo abrir la lista de solicitudes. Recarga la página.');return}
  col=db.collection('solicitudes');
  const reloj=setTimeout(()=>{if(!conectado)aviso('La lista está tardando en abrir. Revisa la conexión.')},10000);
  col.onSnapshot(s=>{conectado=true;clearTimeout(reloj);aviso('');$('zona').hidden=false;
    filas=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>String(b.creada).localeCompare(String(a.creada)));listar()},
    ()=>{clearTimeout(reloj);aviso('No se pudieron leer las solicitudes. Recarga la página.')});
})();
}
