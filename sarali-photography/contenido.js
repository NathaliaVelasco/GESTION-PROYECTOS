/* Servicios, precios y testimonios. Un precio vacío no se muestra. Los precios se escriben solo cuando Sara los confirme.
   TESTIMONIOS: {texto, nombre, proyecto} */
const SERVICIOS=[
{n:'Edición & Retoque',m:'Por foto. Retoque básico, de piel o publicitario.',precio:''},
{n:'Fotografía producto',m:'Catálogo en fondo blanco o foto ambientada, por foto o por paquete.',precio:''},
{n:'Construcción de escenarios',m:'Dirección de arte, diseño del set y fotografía, por producción.',precio:''},
{n:'Bodas',m:'Cobertura completa, de 6 a 10 horas.',precio:''},
{n:'Fotografía de moda',m:'Editorial, lookbook o campaña, por media jornada o jornada completa.',precio:''},
{n:'Reportería y eventos',m:'Eventos corporativos o sociales, por hora o por paquete.',precio:''},
{n:'Retrato',m:'Sesión individual, de marca personal o en estudio, de 1 a 2 horas.',precio:''}];
const TESTIMONIOS=[];
{
const s=document.getElementById('paquetes'),borrador='borrador'in document.documentElement.dataset;
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const l=el('ul','','modos');
SERVICIOS.forEach(x=>{const f=el('li'),b=el('button','Cotizar');b.type='button';b.className='boton hueco';b.dataset.briefing=x.n;b.setAttribute('aria-label','Cotizar '+x.n);f.append(el('h3',x.n),el('p',x.m));if(x.precio)f.append(el('p',x.precio,'precio'));f.append(b);l.append(f)});
s.append(el('h2','Servicios'),l);
if(borrador&&SERVICIOS.some(x=>!x.precio))s.append(el('p','Pendiente: los precios aparecerán aquí cuando Sara los confirme.','pendiente'));
if(TESTIMONIOS.length||borrador){s.append(el('h2','Lo que dicen sus clientes'));
  if(TESTIMONIOS.length){const g=el('div','','tarifas');TESTIMONIOS.forEach(t=>{const a=el('blockquote');a.append(el('p',t.texto),el('footer',[t.nombre,t.proyecto].filter(Boolean).join(', ')));g.append(a)});s.append(g)}
  else s.append(el('p','Pendiente: faltan testimonios reales, con el nombre y el permiso de cada cliente.','pendiente'))}
}
