// Vallas de la ciudad: al pasar el cursor, o al tocarlas, cambian de diseño.
// Esquinas del aviso en la acuarela de 2304 x 1728: arriba izq., arriba der., abajo der., abajo izq.
const VALLAS = {
  ciudad: [[[391, 750], [587, 774], [588, 903], [391, 892]], [[1826, 760], [1950, 740], [1950, 830], [1826, 847]]],
  noche: [[[334, 746], [547, 767], [546, 910], [337, 892]], [[1875, 752], [2011, 729], [2011, 826], [1876, 846]]],
};
const TZ = 'stroke="#4a2c1a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const flor = (x, y, c, r = 1) => `<g transform="translate(${x} ${y}) scale(${r})"><path d="M0 14C2 34 -2 46 1 66" fill="none" ${TZ}/><path d="M1 44C12 32 22 34 24 38C18 48 8 50 1 48z" fill="#8a9a5b" ${TZ}/><g class="gira">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-14" rx="9" ry="13" transform="rotate(${a})" fill="${c}" ${TZ}/>`).join('')}<circle r="7" fill="#f2c14e" ${TZ}/></g></g>`;
const AVISOS = [
  // amanecer
  `<rect width="200" height="140" fill="#f8d3a6"/><g class="gira" style="transform-box:view-box;transform-origin:100px 84px">${Array.from({ length: 12 }, (_, i) => `<path d="M100 40V${i % 2 ? 22 : 14}" transform="rotate(${i * 30} 100 84)" ${TZ}/>`).join('')}</g><circle cx="100" cy="84" r="34" fill="#ee9a3f" ${TZ}/><path d="M-5 112C30 84 62 88 96 106C130 84 168 82 205 104V145H-5z" fill="#8a9a5b" ${TZ}/><path d="M-5 128C50 112 110 124 205 122V145H-5z" fill="#c4683f" ${TZ}/>`,
  // corazón
  `<rect width="200" height="140" fill="#cfe0d6"/><path class="late" d="M100 118C66 92 48 74 48 54C48 34 78 26 100 52C122 26 152 34 152 54C152 74 134 92 100 118z" fill="#d9614f" ${TZ}/><path d="M66 56C68 46 76 44 82 46" fill="none" stroke="#fff3df" stroke-width="5" stroke-linecap="round"/><path class="baila" d="M14 34L24 20L32 34L42 20" fill="none" ${TZ}/><path class="baila" d="M160 112L170 98L178 112L188 98" fill="none" ${TZ}/><circle cx="24" cy="104" r="8" fill="#f2c14e" ${TZ}/><path d="M166 22L186 28L170 42z" fill="#e9a08c" ${TZ}/>`,
  // flores
  `<rect width="200" height="140" fill="#fbf0d8"/><path d="M-5 126C60 114 140 118 205 126V145H-5z" fill="#c9d3a4" ${TZ}/>${flor(46, 62, '#e07a5f', .95)}${flor(102, 46, '#8fb8ad', 1.15)}${flor(158, 62, '#d98a9b', .95)}`,
  // taza
  `<rect width="200" height="140" fill="#e8ab92"/><path class="baila" d="M84 40C74 28 94 24 84 10M112 40C102 28 122 24 112 10" fill="none" stroke="#fff3df" stroke-width="6" stroke-linecap="round"/><path d="M140 66C168 58 168 98 134 94" fill="none" stroke="#4a2c1a" stroke-width="12"/><path d="M140 66C168 58 168 98 134 94" fill="none" stroke="#fff3df" stroke-width="6"/><path d="M52 52H144C146 88 132 112 98 112C64 112 50 88 52 52z" fill="#fff3df" ${TZ}/><path class="late" d="M98 96C86 86 80 80 82 72C86 64 94 66 98 74C102 66 110 64 114 72C116 80 110 86 98 96z" fill="#d9614f" ${TZ}/><path d="M36 120H160" ${TZ}/>`,
];
function vallas() {
  for (const [l, dos] of Object.entries(VALLAS)) {
    const capa = $(`#l-${l} .capa`);
    const una = ([a, b, c, d], i) => {
      const borde = `M${a}L${b}L${c}L${d}z`, m = [(b[0] - a[0] + 4) / 200, (b[1] - a[1]) / 200, (d[0] - a[0]) / 140, (Math.max(d[1] - a[1], c[1] - b[1]) + 6) / 140, a[0] - 2, a[1] - 2].join(' ');
      return `<g class="valla" data-n="${i * 2}"><clipPath id="va-${l}-${i}"><path d="${borde}"/></clipPath><g clip-path="url(#va-${l}-${i})">${AVISOS.map(v => `<g class="aviso-v"><g transform="matrix(${m})">${v}</g></g>`).join('')}</g><path class="toca" d="${borde}"/></g>`;
    };
    $('img', capa).insertAdjacentHTML('afterend', `<svg class="vallas" viewBox="0 0 2304 1728" aria-hidden="true">${dos.map(una).join('')}</svg>`);
    // después del último diseño vuelve a verse el aviso pintado en la acuarela
    const sig = g => { const n = (+g.dataset.n + 1) % (AVISOS.length + 1); g.dataset.n = n; $$('.aviso-v', g).forEach((v, i) => v.classList.toggle('ve', i === n - 1)); };
    $$('.valla', capa).forEach((g, i) => {
      const z = $('.toca', g), pasa = e => { if (e.pointerType === 'mouse') sig(g); };
      z.addEventListener('pointerenter', pasa); z.addEventListener('click', () => sig(g));
      if (l === 'noche') $(`[data-ir=${['cierre', 'regalar'][i]}]`, capa).addEventListener('pointerenter', pasa);
    });
  }
}
