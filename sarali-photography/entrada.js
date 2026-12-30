/* Entrada: un lente enfoca, el diafragma se cierra para tomar la foto y se abre sobre la página */
{
const raiz=document.documentElement,caja=document.getElementById('entrada');
const quitar=()=>{raiz.classList.remove('con-entrada');caja.remove()};
if(!raiz.classList.contains('con-entrada'))caja.remove();
else{
const lienzo=caja.querySelector('canvas'),c=lienzo.getContext('2d'),fotos=[...caja.querySelectorAll('img')],flash=caja.querySelector('i');
const HOJAS=9,T={aparece:700,enfoca:1700,espera:2050,cierra:2210,cerrado:2330,abre:3500};
const lim=x=>Math.min(1,Math.max(0,x)),suave=x=>x*x*(3-2*x),tramo=(t,a,b)=>lim((t-a)/(b-a));
let W,H,D,inicio=0,vivo=true;
const medir=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;lienzo.width=W*D;lienzo.height=H*D};
const circulo=(r,x=0,y=0)=>{c.beginPath();c.arc(x,y,r,0,7)};
const textoCurvo=(s,r,ini,sep)=>{c.save();c.rotate(ini);for(const l of s){const w=c.measureText(l).width+sep;c.rotate(w/2/r);c.fillText(l,0,-r);c.rotate(w/2/r)}c.restore()};
const pintar=(R,hueco,giro,luz)=>{
  c.setTransform(D,0,0,D,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#0c0c0c';c.fillRect(0,0,W,H);
  c.save();c.translate(W/2,H/2);
  /* cuerpo del lente */
  const aro=(r,a,b)=>{const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,'#080808');c.fillStyle=g;circulo(r);c.fill()};
  aro(R*1.72,'#4a4a4a','#1c1c1c');aro(R*1.69,'#262626','#161616');
  /* anillo de enfoque estriado */
  c.save();c.rotate(giro);c.strokeStyle='#0009';c.lineWidth=R*.018;for(let i=0;i<120;i++){c.rotate(Math.PI/60);c.beginPath();c.moveTo(0,-R*1.55);c.lineTo(0,-R*1.67);c.stroke()}
  c.restore();
  aro(R*1.53,'#3a3a3a','#1a1a1a');aro(R*1.51,'#202020','#131313');
  /* escala de distancias, gira al enfocar */
  c.save();c.rotate(giro);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d9d9d9';c.font=`400 ${R*.085}px Ysabeau,sans-serif`;
  ['0.5','0.7','1','1.5','2','3','5','∞'].forEach((s,i)=>{c.save();c.rotate((i-5)*.27);c.fillText(s,0,-R*1.4);c.fillRect(-R*.004,-R*1.33,R*.008,R*.04);c.restore()});c.restore();
  c.fillStyle='#d8b262';c.beginPath();c.moveTo(0,-R*1.29);c.lineTo(-R*.025,-R*1.235);c.lineTo(R*.025,-R*1.235);c.fill();
  aro(R*1.22,'#444','#1b1b1b');aro(R*1.2,'#1a1a1a','#0e0e0e');
  c.fillStyle='#e8e8e8';c.textAlign='center';c.textBaseline='middle';c.font=`400 ${R*.088}px Ysabeau,sans-serif`;
  textoCurvo('SaraLi Photography',R*1.1,-Math.PI*.36-.12,R*.022);c.fillStyle='#a8a8a8';textoCurvo('Medellín, Colombia',R*1.1,Math.PI*.7,R*.022);
  aro(R*1.01,'#333','#0a0a0a');
  /* hojas del diafragma */
  const a=Math.max(hueco*R,.001),tw=-.9*hueco+.35,v=[...Array(HOJAS)].map((_,i)=>{const o=tw+i*2*Math.PI/HOJAS;return[Math.cos(o)*a,Math.sin(o)*a]});
  const p=v.map(([x,y],i)=>{const[u,w]=v[(i+HOJAS-1)%HOJAS];let dx=x-u,dy=y-w;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const b=x*dx+y*dy,k=-b+Math.sqrt(Math.max(0,b*b-(x*x+y*y)+R*R));return[x+dx*k,y+dy*k]});
  c.save();circulo(R);c.clip();
  v.forEach((q,i)=>{const n=(i+1)%HOJAS,an=Math.atan2(p[i][1],p[i][0]),z=Math.round(34+22*Math.cos(an+2.3));
    const g=c.createLinearGradient(q[0],q[1],p[n][0],p[n][1]);g.addColorStop(0,`rgb(${z+16},${z+16},${z+17})`);g.addColorStop(1,`rgb(${z-8},${z-8},${z-7})`);
    c.beginPath();c.moveTo(...q);c.lineTo(...v[n]);c.lineTo(...p[n]);const m=Math.atan2(p[n][1],p[n][0]);c.arc(0,0,R*1.02,m,Math.atan2(p[i][1],p[i][0]),true);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#050505';c.lineWidth=Math.max(1,R*.006);c.stroke()});
  c.restore();
  if(hueco>.002){c.globalCompositeOperation='destination-out';c.beginPath();if(hueco>.985)c.arc(0,0,R*.99,0,7);else v.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill();c.globalCompositeOperation='source-over'}
  /* reflejos del vidrio */
  if(luz>0){c.save();circulo(R);c.clip();c.globalAlpha=luz;const g=c.createRadialGradient(-R*.4,-R*.5,0,-R*.4,-R*.5,R*.95);g.addColorStop(0,'#ffffff40');g.addColorStop(.45,'#ffffff12');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);
    c.fillStyle='#ffffff1c';c.beginPath();c.ellipse(-R*.42,-R*.46,R*.3,R*.17,-.8,0,7);c.fill();c.fillStyle='#d8b26222';circulo(R*.12,R*.42,R*.46);c.fill();c.restore()}
  c.restore()};
const cuadro=ahora=>{if(!vivo)return;inicio||=ahora;const t=ahora-inicio,base=Math.min(W,H)*.29;
  const ap=suave(tramo(t,0,T.aparece)),f=tramo(t,T.aparece,T.enfoca);
  /* busca el foco: se pasa un poco y vuelve */
  const giro=-1.05+1.05*(suave(f)+.16*Math.sin(f*Math.PI*2)*(1-f)),nitidez=f<=0?0:lim(suave(f)-.22*Math.sin(f*Math.PI*2)*(1-f)*-1);
  fotos[1].style.opacity=lim(nitidez*2);fotos[2].style.opacity=lim(nitidez*2-1);
  let R=base*(.9+.1*ap),hueco=.12+.76*ap,luz=ap;
  if(t>T.espera)hueco=.88*(1-suave(tramo(t,T.espera,T.cierra)));
  if(t>T.cierra){caja.classList.add('tomada');flash.style.opacity=.85*(1-tramo(t,T.cierra,T.cerrado+260))}
  if(t>T.cerrado){const x=tramo(t,T.cerrado,T.abre),e=x*x*x;hueco=suave(lim(x*1.5));luz=1-x;R=base+(Math.hypot(W,H)/2*1.12-base)*e}
  pintar(R,hueco,giro,luz);caja.style.opacity=t<250?'':'';
  if(t<T.abre)requestAnimationFrame(cuadro);else terminar()};
const terminar=()=>{if(!vivo)return;vivo=false;removeEventListener('resize',medir);removeEventListener('keydown',saltar);quitar()};
const saltar=()=>{if(!vivo||caja.classList.contains('sale'))return;caja.classList.add('sale');setTimeout(terminar,260)};
medir();addEventListener('resize',medir);addEventListener('keydown',saltar);caja.onclick=saltar;
const lista=Promise.all([...fotos.map(f=>f.decode().catch(()=>{})),document.fonts?.load('400 20px Ysabeau').catch(()=>{})]);
pintar(Math.min(W,H)*.26,.12,-1.05,0);
Promise.race([lista,new Promise(r=>setTimeout(r,2000))]).then(()=>requestAnimationFrame(cuadro));
setTimeout(terminar,9000);
}
}
