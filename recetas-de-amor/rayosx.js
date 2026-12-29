// Port X-Ray (Simulado). Solo dibuja: lee qué página, pose, respiración y tema están activos, y no escribe nada en el libro.
const RayosX = (() => {
  const EST = { abierto: ['#8fe7ee', 'solid'], espera: ['#f3d13b', 'dashed'], bloqueado: ['#f08fb8', 'dotted'] }, NOM = { abierto: 'Abierto', espera: 'En espera', bloqueado: 'Bloqueado o latente' };
  const caja = $('#rayos'), boton = $('#b-rayos'); let turno = 0, ruido = 0;
  // latencia ficticia, estable para cada puerto hasta el siguiente escaneo
  const lat = i => 4 + (i * 37 + ruido * 13) % 58;
  const puertos = () => {
    const v = Libro.mira(), pose = v.poses;
    return [
      ['Contenedor de páginas', 'entrada', 'abierto', `recibe «${v.titulo}»`, 40, 70],
      ['Contenedor de páginas', 'salida', v.hay ? 'abierto' : 'bloqueado', v.hay ? 'página siguiente lista' : 'fin del libro', 440, 70],
      ['Personaje SVG', 'ranura A', pose[0] ? 'abierto' : 'espera', pose[0] ? `pose «${pose[0]}»` : 'sin pose en esta página', 40, 180],
      ['Personaje SVG', 'ranura B', pose[1] ? 'abierto' : 'bloqueado', pose[1] ? `pose «${pose[1]}»` : 'latente, reservada', 440, 180],
      ['Canal de respiración', 'entrada de aire', v.aire ? 'abierto' : 'espera', v.aire ? 'pausa en curso' : 'espera la pausa', 40, 290],
      ['Canal de respiración', 'salida de aire', v.aire ? 'abierto' : 'bloqueado', v.aire ? 'ritmo 4 y 4' : 'latente hasta respirar', 440, 290],
      ['Estado de tema', 'día', v.noche ? 'espera' : 'abierto', v.noche ? 'en reposo' : 'tema activo', 40, 400],
      ['Estado de tema', 'noche', v.noche ? 'abierto' : 'espera', v.noche ? 'tema activo' : 'en reposo', 440, 400],
    ];
  };
  const cable = { solid: '', dashed: '9 6', dotted: '2 7' };
  function placa() {
    const P = puertos();
    return `<svg viewBox="0 0 620 500" role="img" aria-label="Radiografía simulada de los puertos del libro">
      <defs><pattern id="rx" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#4c98a0" stroke-width=".5" opacity=".35"/></pattern></defs>
      <rect width="620" height="500" rx="14" fill="#0b232a"/><rect width="620" height="500" rx="14" fill="url(#rx)"/>
      <g transform="translate(26 0)" fill="#8fe7ee" stroke="#8fe7ee"><rect x="205" y="34" width="150" height="430" rx="10" fill-opacity=".07" stroke-opacity=".5"/><rect x="215" y="42" width="140" height="414" rx="8" fill-opacity=".08" stroke-opacity=".35"/><rect x="225" y="50" width="130" height="398" rx="6" fill-opacity=".1" stroke-opacity=".25"/><path d="M215 34V464" stroke-width="5" stroke-opacity=".4"/></g>
      <g transform="translate(20 0)" fill="none" stroke="#8fe7ee" stroke-opacity=".5" stroke-dasharray="3 5">${[80, 100, 120, 380, 400, 420].map(y => `<path d="M240 ${y}H340"/>`).join('')}<circle cx="290" cy="195" r="24"/><path d="M290 219V262M256 285q34-44 68 0M262 312q28-22 56 0t56 0" /></g>
      ${P.map((p, i) => { const [k, l] = EST[p[2]], iz = i % 2 === 0, y = p[5] + 32; return `<g class="p" data-i="${i}"><path d="M${iz ? 208 : 412} ${y}C${iz ? 232 : 388} ${y} ${iz ? 232 : 388} ${y + 12} ${iz ? 262 : 358} ${y + 12}" fill="none" stroke="${k}" stroke-width="2.5" stroke-dasharray="${cable[l]}"/><rect x="${p[4] - 28}" y="${p[5] - 14}" width="196" height="88" rx="9" fill="${k}" fill-opacity=".1" stroke="${k}" stroke-width="1.6" stroke-dasharray="${cable[l]}"/><text x="${p[4] - 16}" y="${p[5] + 7}">${p[0]}</text><text class="m" x="${p[4] - 16}" y="${p[5] + 25}">${p[1]}</text><text x="${p[4] - 16}" y="${p[5] + 44}" style="fill:${k}">${NOM[p[2]]}</text><text class="m" x="${p[4] - 16}" y="${p[5] + 62}">${lat(i)} ms ficticios</text></g>`; }).join('')}
      <rect id="rx-l" x="0" y="-60" width="620" height="46" fill="#c9f3f6" opacity=".22"/></svg>`;
  }
  function pinta() { if (caja.hidden) return; turno++; $('#rx-p', caja).innerHTML = placa(); }
  const di = s => { $('.leer', caja).textContent = s; };
  function abre(si = caja.hidden) {
    caja.hidden = !si; boton?.setAttribute('aria-pressed', si); turno++; if (!si) return;
    caja.innerHTML = `<div class="cie"><h3>Port X-Ray (Simulado)</h3><button data-c aria-label="Cerrar Port X-Ray">Cerrar</button></div><p class="rot">Simulación visual. No mide equipos reales ni hace lecturas clínicas. Las latencias son inventadas.</p><div id="rx-p"></div>
      <ul>${Object.keys(EST).map(k => `<li style="--k:${EST[k][0]};--l:${EST[k][1]}">${NOM[k]}</li>`).join('')}</ul><button class="ll" data-e>Simular escaneo</button><p class="leer" role="status">Lista para el escaneo simulado. El libro no cambia mientras se recorre.</p>`;
    $('[data-c]', caja).onclick = () => { abre(false); boton?.focus(); }; $('[data-e]', caja).onclick = escanea; pinta(); $('[data-e]', caja).focus();
  }
  async function escanea() {
    ruido++; pinta(); const yo = turno, P = puertos(), pausa = ms => new Promise(r => setTimeout(r, ms)), g = $$('.p', caja), l = $('#rx-l', caja);
    l.style.transition = 'transform .6s linear';
    for (let i = 0; i < P.length; i++) {
      if (turno !== yo) return; g.forEach((x, k) => x.classList.toggle('on', k === i)); l.style.transform = `translateY(${P[i][5] + 68}px)`;
      di(`${i + 1} de ${P.length}. ${P[i][0]}, ${P[i][1]}: ${NOM[P[i][2]].toLowerCase()}, ${P[i][3]}. Latencia ficticia: ${lat(i)} ms.`); await pausa(900);
    }
    if (turno !== yo) return; g.forEach(x => x.classList.remove('on')); l.style.transform = ''; const c = k => P.filter(p => p[2] === k).length;
    di(`Escaneo simulado completo: ${c('abierto')} abiertos, ${c('espera')} en espera, ${c('bloqueado')} bloqueados o latentes. El contenido del libro quedó igual.`);
  }
  if (boton) boton.onclick = () => abre();
  addEventListener('keydown', e => { if (TALLER && e.key.toLowerCase() === 'x' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input,textarea') && !$('dialog[open]')) abre(); else if (e.key === 'Escape' && !caja.hidden) abre(false); });
  return { pinta };
})();
