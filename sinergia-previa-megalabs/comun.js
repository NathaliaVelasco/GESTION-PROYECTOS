/* Sinergia Previa: datos y funciones que comparten avance, plenaria y valoración */
const T=[["El Delfín del Pacífico", "#00897B"], ["El Coral Guardián", "#E4572E"], ["La Mantarraya", "#1F3A68"], ["El Pez Cirujano", "#2F80ED"], ["El Faro del Arrecife", "#F2C14E"], ["La Estrella de Mar", "#8E44AD"], ["El Pulpo del Pacífico", "#D6246E"], ["El Pez Vela", "#3F51B5"], ["El Caballito de Mar", "#F29CB7"], ["El Pez Payaso", "#F57C00"], ["La Tortuga Carey", "#6D4C41"], ["La Anémona", "#9CCC65"], ["El Halcón Marino", "#26C6DA"], ["El Nautilus", "#C8A27A"], ["La Perla del Pacífico", "#B8C5D6"]].map((t,i)=>({id:i+1,n:t[0],c:t[1]}));
const F=[
['Ciencia','Dominar la ciencia de cada molécula','Capacitación médica previa de alto nivel'],
['Mensaje','Argumentos claros para cada perfil (médico, dermo, farmacia, consumidor final)','Estrategia y mensajes por perfil, incluido el consumidor final, listos antes del lanzamiento'],
['Material','Muestra médica y material promocional a tiempo','Aprobaciones de Compliance y material en tiempo récord'],
['Disponibilidad','Producto disponible y rotando en farmacia','Stock garantizado y distribución ágil'],
['Datos y digital','Herramientas digitales de impacto para la visita','Datos de DDD y rotación compartidos con campo'],
['Foco','Saber qué marcas priorizar en cada visita','Priorización clara del portafolio y metas por marca']];
const AR=['Gerencia General','Comercial','Marketing','Promoción','Médica','Personas y Cultura','Finanzas','Compliance','Operaciones / cadena de suministro','Fuerza de ventas en campo'];
const IN=[['Velocidad de penetración de las nuevas marcas','Penetración de las nuevas marcas'],['Cobertura y frecuencia en médicos clave (IE/PX)','Cobertura y frecuencia'],['Rotación en anaquel y punto de venta','Rotación en anaquel'],['Tiempos de respuesta en procesos comerciales','Tiempos de respuesta'],['Calidad de la relación con el médico (un único representante, Proyecto Evolución)','Relación con el médico']];
const ES=['Burocracia y tiempos de aprobación','Comunicación lenta o incompleta entre oficina y campo','Resistencia a cambiar procesos','Demasiadas prioridades al mismo tiempo','Herramientas o sistemas que frenan','Roles poco claros en la nueva estructura'];
const MOM=['Descubrir a mi equipo','El mural de las huellas','El Espejo','Los paneles de la plenaria','El rompecabezas de mi equipo'];
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),nf=v=>String(v).replace('.',',');
const API={url:'https://tovzbcwwdxueejgidoze.supabase.co/rest/v1/rpc/',key:'sb_publishable_yPT5OX_98FUcFyLzy4QFAg_cvBdOvCW'},TOTAL=300,POR=20;
async function rpc(f,d={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const q=await fetch(API.url+f,{method:'POST',signal:c.signal,headers:{apikey:API.key,'Content-Type':'application/json'},body:JSON.stringify(d)});if(!q.ok)throw Error(q.status);return await q.json()}finally{clearTimeout(t)}}

/* ============ MUESTRA: 190 personas simuladas. Avance y plenaria calculan sobre las mismas respuestas ============ */
const CM=['Compartir con mi equipo lo que aprendo en cada visita','Responder a campo en menos de 24 horas','Estudiar las nuevas marcas antes del primer día de visitas','Llamar a Marketing antes de que el problema llegue al médico','Reportar cada quiebre de stock el mismo día','Escuchar primero al médico y después presentar la marca','Priorizar tres marcas por visita y hacerlo bien','Acompañar a mi equipo en campo dos veces al mes','Simplificar una aprobación que hoy frena a campo','Usar los datos de rotación para decidir cada visita','Pedir ayuda a tiempo y ofrecerla sin que me la pidan','Dejar lista la información de cada marca antes del lanzamiento'];
let MU=null;
function muestra(){if(MU)return MU;let s=2027;const z=()=>(s=s*16807%2147483647)/2147483647,w=p=>{let r=z()*p.reduce((a,b)=>a+b,0);for(let i=0;i<p.length;i++)if((r-=p[i])<0)return i;return p.length-1};
 const N=['Ana','Luis','Carla','Mateo','Sofía','Jorge','Elena','Pablo','Lucía','Andrés','Daniela','Óscar','Marcela','Iván'],A=['Ramírez','Gómez','Castillo','Mejía','Portillo','Rivas','Aguilar','Flores','Chacón','Molina','Ávila','Serrano'],P=[],R=[],EQ=[16,12,14,12,13,15,10,12,14,17,10,14,12,8,11];
 EQ.forEach((n,e)=>{for(let i=0;i<n;i++){const t=Date.now()-z()*4e8,r=z()<.95;P.push({nombre:N[z()*14|0]+' '+A[z()*12|0]+' '+A[z()*12|0],correo:`persona${P.length+1}@ejemplo.com`,equipo:e+1,completo:t,raspo:r?t+3e4:null,insignia:r&&z()<.7?t+9e4:null})}});P.sort((a,b)=>b.completo-a.completo).forEach((p,i)=>p.n=P.length-i);
 for(let i=0;i<190;i++){const l=i%5===4&&i<175,o=[],q=l?[5,6,6,5,3,7]:[5,7,10,8,3,4];for(let k=0;k<3;k++){const j=w(q);o.push(j);q[j]=0}const a=w(l?[1,4,4,3,3,1,1,3,4,8]:[1,5,9,3,6,1,1,6,9,1]);
  R.push({rol:l?'lider':'campo',m:1+w(l?[0,0,1,2,4,7,12,18,12,6]:[1,2,4,7,13,19,23,20,11,6]),o,a,i:w([[3,2,2,3,2],[3,3,3,5,2],[9,3,3,2,3],[3,5,4,2,2],[2,6,1,1,9],[1,1,1,3,2],[1,1,1,4,1],[1,1,1,10,1],[2,1,10,3,1],[4,6,4,3,6]][a]),e:w(l?[5,5,5,9,3,5]:[10,12,4,8,5,5]),c:w([7,5,9,4,5,6,6,3,4,6,5,5]),id:'m'+i,d:false})}
 const vis=new Set;R.forEach(r=>{if(!vis.has(r.c)&&vis.size<8){vis.add(r.c);r.d=true}});
 return MU={P,R,EQ,V:{n:84,ver:true,promedio:4.4,notas:[1,2,7,26,48],modelo_prom:4.3,modelos:[1,3,9,28,43],claridad_prom:3.9,claridades:[2,6,16,32,28],gustos:[24,13,18,10,19],comentarios:['Me encantó raspar y descubrir a mi equipo.','Más tiempo en el mural.','Excelente energía desde la llegada.']}}}
const media=l=>l.length?Math.round(l.reduce((a,r)=>a+r.m,0)/l.length*10)/10:null;
/* misma forma que devuelve la función sinergia_final */
function finalMuestra(){const{R,EQ}=muestra(),C=R.filter(r=>r.rol==='campo'),L=R.filter(r=>r.rol==='lider'),cu=(k,n)=>Array.from({length:n},(_,g)=>{const x=R.filter(r=>r[k]===g).length;return x<5?null:x}),pt=l=>F.map((_,g)=>l.reduce((a,r)=>{const p=r.o.indexOf(g);return a+(p<0?0:3-p)},0)),du={},pa={};
 R.forEach(r=>{const k=r.a+'-'+r.i;du[k]=(du[k]||0)+1;new Set(CM[r.c].toLowerCase().replace(/[^\p{L} ]/gu,' ').split(/\s+/).filter(x=>x.length>3)).forEach(x=>pa[x]=(pa[x]||0)+1)});
 return{n:190,total:190,equipos:EQ,r:{bandas:[R.filter(r=>r.m<5).length,R.filter(r=>r.m>4&&r.m<8).length,R.filter(r=>r.m>7).length],promedio:media(R),campo:media(C),lider:media(L),cc:pt(C),cl:pt(L),areas:cu('a',10),esponjas:cu('e',6),duplas:Object.entries(du).map(([k,n])=>({a:+k.split('-')[0],i:+k.split('-')[1],n})).filter(x=>x.n>4).sort((a,b)=>b.n-a.n).slice(0,5),palabras:Object.entries(pa).map(([p,n])=>({p,n})).sort((a,b)=>b.n-a.n),compromisos:R.filter(r=>r.d).map(r=>CM[r.c])}}}

/* ============ ARRECIFE VIVO: agua (WebGL), peces y burbujas (canvas) ============
   modo 'libre': cruzan toda la pantalla. modo 'lados': entran y salen por los costados, sin tapar el contenido. */
function mar({host,agua,peces,modo='libre',centro=()=>1240,oscuro=true}){
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,AT=[[0, 0, 260, 176, 177], [264, 0, 260, 158, 147], [528, 0, 152, 75, 76], [684, 0, 140, 86, 70], [828, 0, 204, 100, 102], [0, 180, 181, 94, 90], [185, 180, 179, 81, 89], [368, 180, 206, 145, 103], [578, 180, 207, 133, 103], [789, 180, 127, 69, 63], [920, 180, 153, 57, 76], [0, 329, 159, 61, 79], [163, 329, 156, 70, 78], [323, 329, 134, 69, 67], [461, 329, 115, 55, 57], [580, 329, 99, 53, 49], [683, 329, 131, 67, 65]],foto=new Image(),pz=new Image();
 let gl=null,u={},W=0,H=0,r=1,ult=0,raf=0,P=[],B=[],mx=-999,my=-999;const az=(a,b)=>a+Math.random()*(b-a),lado=()=>Math.max(0,(W-Math.min(W,centro(W)))/2);
 function inicia(){gl=agua.getContext('webgl',{antialias:false,alpha:false});if(!gl)return agua.remove();
  const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D s;uniform float t;uniform vec2 k;void main(){vec2 q=(v-.5)*k+.5;float f=smoothstep(0.,.06,q.x)*smoothstep(1.,.94,q.x)*smoothstep(0.,.06,q.y)*smoothstep(1.,.96,q.y);vec2 d=vec2(sin(q.y*11.+t*.9)*.0042+sin(q.y*27.-t*1.3+q.x*9.)*.0016,sin(q.x*9.+t*.7)*.0050+sin(q.x*23.+t*1.1+q.y*7.)*.0016);vec3 c=texture2D(s,q+d*f).rgb;float l=sin(v.x*7.+v.y*5.+t*.35)*sin(v.x*3.-v.y*8.-t*.28);gl_FragColor=vec4(c+c*.10*l*(1.-v.y),1.);}'));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){gl=null;return agua.remove()}gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,foto);u={t:gl.getUniformLocation(p,'t'),k:gl.getUniformLocation(p,'k')}}
 function mide(){W=host.clientWidth;H=host===document.documentElement?innerHeight:host.clientHeight;r=Math.min(devicePixelRatio,1.75);for(const c of[agua,peces])if(c){c.width=W*r;c.height=H*r}if(gl){const e=W/H,i=foto.naturalWidth/foto.naturalHeight;gl.viewport(0,0,agua.width,agua.height);gl.uniform2f(u.k,e>i?1:e/i,e>i?i/e:1)}}
 function nace(i,ini){const a=AT[i%AT.length];if(modo==='lados'){const l=lado(),ancho=Math.min(l*.62,a[4]*Math.max(.7,Math.min(1.1,W/1700)));return{i,a,ancho,l:i%2?1:-1,y:az(H*.06,H*.92),g:ini?az(0,Math.PI):0,v:az(.16,.28),f:az(0,6),am:az(6,16),prisa:0}}
  const ancho=a[4]*Math.max(.62,Math.min(1.15,W/1500))*az(.85,1.15),dir=Math.random()<.5?-1:1;return{i,a,ancho,dir,x:ini?az(0,W):dir>0?-ancho:W+ancho,y:az(H*.07,H*.8),v:az(16,38)*(a[4]<70?1.4:1),f:az(0,6),am:az(8,26),prisa:0}}
 const burbuja=ini=>{const l=lado(),x=modo==='lados'?(Math.random()<.5?az(4,Math.max(12,l-12)):W-az(4,Math.max(12,l-12))):az(0,W);return{x,y:ini?az(0,H):H+20,r:az(3,modo==='lados'?Math.min(11,Math.max(5,l*.09)):9),v:az(20,50),f:az(0,6)}};
 function puebla(){const l=modo==='lados';P=Array.from({length:l?(lado()<60?0:lado()<130?6:10):W<600?9:17},(_,i)=>nace(i,true));if(!l)P.sort((a,b)=>a.ancho-b.ancho);B=Array.from({length:l?(lado()<60?8:26):W<600?10:20},()=>burbuja(true))}
 function cuadro(t){raf=0;if(host.hidden||document.hidden){ult=0;return}const dt=ult?Math.min(.05,(t-ult)/1000):0;ult=t;const s=t/1000;
  if(gl&&getComputedStyle(agua).opacity>0){gl.uniform1f(u.t,quieto?0:s);gl.drawArrays(gl.TRIANGLES,0,3)}
  const x=peces.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);
  B.forEach((b,n)=>{b.y-=b.v*dt;if(b.y<-20)B[n]=b=burbuja(false);x.beginPath();x.arc(b.x+Math.sin(s*1.4+b.f)*7,b.y,b.r,0,7);x.fillStyle='#8fded22e';x.fill();x.lineWidth=1.6;x.strokeStyle=oscuro?'#d8fffbcc':'#74c9bccc';x.stroke()});
  P.forEach((p,n)=>{let X,giro;
   if(modo==='lados'){p.g+=p.v*dt;if(p.g>Math.PI)P[n]=p=nace(p.i,false);const l=lado(),fuera=p.ancho*.6,prof=l-p.ancho*.55-8,k=-fuera+(prof+fuera)*Math.sin(p.g);X=p.l<0?k:W-k;giro=Math.max(-1,Math.min(1,Math.cos(p.g)*7))*(p.l<0?1:-1);if(Math.abs(giro)<.08)giro=.08}
   else{const c=Math.hypot(p.x-mx,p.y-my)<110;p.prisa+=((c?1:0)-p.prisa)*Math.min(1,dt*(c?9:1.1));p.x+=p.dir*p.v*(1+p.prisa*6)*dt;if(p.x<-p.ancho*1.2||p.x>W+p.ancho*1.2)P[n]=p=nace(p.i,false);X=p.x;giro=p.dir}
   const[sx,sy,sw,shh]=p.a,e=p.ancho/sw,k=12,fr=s*(4.6+p.prisa*9)+p.f;x.save();x.translate(X,p.y+Math.sin(s*.55+p.f)*p.am);x.scale(-giro,1);x.rotate(Math.cos(s*.55+p.f)*.07);
   for(let j=0;j<k;j++){const q=j/(k-1);x.drawImage(pz,sx+j*sw/k,sy,sw/k,shh,(j/k-.5)*p.ancho,-shh*e/2+Math.sin(fr-q*3)*p.ancho*.05*q*q,p.ancho/k+.6,shh*e)}x.restore()});
  if(!quieto)raf=requestAnimationFrame(cuadro)}
 const sigue=()=>{if(!raf&&!host.hidden)raf=requestAnimationFrame(cuadro)},trae=(i,s)=>{i.src=s;return i.decode()};
 Promise.all([trae(pz,'../img/peces.webp'),agua?trae(foto,'../img/mar-limpio.webp'):0]).then(()=>{if(agua)inicia();mide();puebla();sigue()}).catch(()=>{});
 addEventListener('resize',()=>{if(pz.complete&&!host.hidden){mide();puebla();sigue()}});document.addEventListener('visibilitychange',sigue);
 host.addEventListener('pointermove',e=>{const q=peces.getBoundingClientRect();mx=e.clientX-q.left;my=e.clientY-q.top});
 return{modo(m){if(m!==modo){modo=m;if(W){puebla();sigue()}}},sigue}}
