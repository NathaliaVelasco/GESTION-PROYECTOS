/* Bienvenida: ¿Quién es quién?, diagnóstico y revisión de resultados. Los textos están en contenido.js */
window.VISTAS = {
  recorrido: { t: 'La Gran Célula', s: 'Cómo está conformada', f: M => {
    const { $, K, sig } = M, R = K.recorrido; let i = M.mem.rec || 0;
    const pinta = () => {
      const c = R[i], [x, y, a, b] = c.z; M.mem.rec = i;
      $('esc').onclick = null;
      $('esc').innerHTML = `<div class="dos"><div class="tabl"><img src="img/celula.webp?v=2" alt="Ilustración de la Gran Célula. En el centro, el cliente"><svg viewBox="0 0 2576 1449" aria-hidden="true"><path fill-rule="evenodd" fill="#1d1e20" opacity=".62" d="M0 0H2576V1449H0ZM${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z"/><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="#ff7900" stroke-width="12"/></svg></div>
       <div aria-live="polite">${i ? '' : '<p style="font-size:18px">Evoforma está conformada por <b>seis grupos de trabajo</b>, que llamamos células. Juntas forman la Gran Célula y en su núcleo está <b>el cliente</b>. Recórrela antes de armarla.</p>'}
        <p class="mut" style="margin-bottom:4px">${i ? `Célula ${i} de 6` : 'En el centro'}</p><h2>${c.n}</h2><p style="font-size:19px;font-weight:600">${c.x}</p>${c.l ? `<div class="aviso">${c.l}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end">${i ? '<button id="atras" style="font-size:18px;padding:14px 24px">Atrás</button>' : ''}${sig(i < R.length - 1 ? (i ? 'Siguiente célula' : 'Conocer las células') : 'Armar la Gran Célula')}</div>
        ${M.listoPaso(2) && i < R.length - 1 ? '<p style="margin-top:18px"><button id="salta">Ya la conozco, ir a armarla</button></p>' : ''}</div></div>`;
      $('sig').onclick = () => { if (i < R.length - 1) { i++; pinta(); scrollTo(0, 0); } else { M.mem.rec = 0; M.hecho(2); location.hash = 'celula'; } };
      if ($('atras')) $('atras').onclick = () => { i--; pinta(); }; if ($('salta')) $('salta').onclick = () => { location.hash = 'celula'; };
    };
    pinta();
  } },

  celula: { t: 'Arma la Gran Célula', s: 'Cada rostro en su lugar', f: M => {
    const { $, K, esc, sig } = M, W = 2576, H = 1449, L = K.rostros;
    const g = M.mem.celula ??= { ok: {}, sel: null, err: 0, mal: null };
    const orden = M.baraja(L, M.rng(21));
    const tx = (x, y, s, w, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Roboto Condensed, Arial Narrow, sans-serif" font-size="${w > 500 ? 28 : 25}" font-weight="${w}" fill="#111">${esc(s)}</text>`;
    const rotulo = r => r.lados ? (g.ok[r.id] ? tx(1174, 292, r.n.toUpperCase(), 600, 'end') : '') + tx(1402, 292, r.rol, 400, 'start') : (g.ok[r.id] ? tx(r.x, r.ly, r.n.toUpperCase(), 600) : '') + tx(r.x, r.ly + 27, r.rol, 400) + (r.sub ? tx(r.x, r.ly + 53, r.sub, 400) : '');
    const pinta = msg => {
      const n = Object.keys(g.ok).length, fin = n === L.length; if (fin && !M.listoPaso(3)) M.hecho(3);
      $('esc').innerHTML = `<style>
        .tab{position:relative;min-width:860px;max-width:max(860px,calc((100vh - 300px)*1.778));margin:auto;aspect-ratio:${W}/${H}}.tab>img,.tab>svg{position:absolute;inset:0;width:100%;height:100%}
        .caj{position:absolute;transform:translate(-50%,-50%);border-radius:50%;padding:0;min-height:0;aspect-ratio:1;background:transparent;border:4px dashed #8a9499;overflow:hidden}.caj img{width:100%;height:100%;display:block}
        .caj.ya,.caj.ya:hover:not(:disabled){border:7px solid #13904a}.caj.no,.caj.no:hover:not(:disabled){border:7px solid #d81313;animation:tiembla .35s}
        @keyframes tiembla{25%{transform:translate(-56%,-50%)}75%{transform:translate(-44%,-50%)}}
        .aviso.si{border-color:#13904a;background:#e6f5ec}.aviso.mal{border-color:#d81313;background:#fdeaea}
        .car{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.car button{width:80px;height:80px;border-radius:50%;padding:0;overflow:hidden;border:4px solid var(--line);touch-action:manipulation}.car img{width:100%;height:100%;display:block;pointer-events:none}.car .on{border-color:#ff7900;outline:4px solid #ff7900}
        @media(max-width:600px){.car{gap:6px}.car button{width:60px;height:60px}}.car .vuela{position:fixed;z-index:20;pointer-events:none}</style>
       <div class="aviso ${g.mal ? 'mal' : msg && msg[0] === '✓' || fin ? 'si' : ''}" aria-live="polite" style="margin-top:0;display:flex;gap:16px;justify-content:space-between"><span>${fin ? `La Gran Célula está completa. ${g.err ? `Hubo ${g.err} ${g.err === 1 ? 'intento fallido' : 'intentos fallidos'}.` : 'Sin un solo error.'}` : msg || 'Lleva cada rostro a su círculo. Arrástralo, o tócalo y luego toca el círculo. Su nombre aparece cuando aciertas.'}</span><b style="white-space:nowrap;flex:none;min-width:max-content">${n} de ${L.length}</b></div>
       ${fin ? `<div style="margin-bottom:16px;display:flex;flex-wrap:wrap;gap:10px">${sig('Seguir al paso 4')}<button id="otro" style="margin-top:18px;font-size:18px;padding:14px 24px">Volver a armarla</button></div>` : `<div class="car">${orden.filter(r => !g.ok[r.id]).map(r => `<button data-r="${r.id}" class="${g.sel === r.id ? 'on' : ''}" aria-label="Rostro ${orden.indexOf(r) + 1}"><img src="img/r-${r.id}.webp" alt=""></button>`).join('')}</div>`}
       <div class="scroll" id="desl" style="overflow-x:auto"><div class="tab"><img src="img/celula.webp?v=2" alt="Ilustración de la Gran Célula con un círculo para cada líder y el cliente en el núcleo">
        <svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${L.map(rotulo).join('')}</svg>
        ${L.map(r => `<button class="caj ${g.ok[r.id] ? 'ya' : g.mal?.[0] === r.id ? 'no' : ''}" data-c="${r.id}" style="left:${r.x / W * 100}%;top:${r.y / H * 100}%;width:${r.r * 2 / W * 100}%" aria-label="${g.ok[r.id] ? 'Correcto: ' + r.n + ', ' : 'Círculo vacío: '}${r.rol}${r.sub ? ', ' + r.sub : ''}">${g.ok[r.id] ? `<img src="img/r-${r.id}.webp" alt="">` : g.mal?.[0] === r.id ? `<img src="img/r-${g.mal[1]}.webp" alt="">` : ''}</button>`).join('')}</div></div>`;
      $('esc').onclick = null;
      if (fin) { $('sig').onclick = () => M.aPaso(4); $('otro').onclick = () => { M.mem.celula = null; VISTAS.celula.f(M); scrollTo(0, 0); }; }
      document.querySelectorAll('.caj').forEach(b => b.onclick = () => {
        const c = b.dataset.c, r = L.find(x => x.id === c); if (g.ok[c]) { g.mal = null; return refresca(`✓ <b>${r.n}</b>, ${r.rol}. ${r.para}`); }
        g.sel ? poner(g.sel, c) : refresca('Primero elige un rostro de la fila.');
      });
      document.querySelectorAll('[data-r]').forEach(mueve);
    };
    const refresca = m => { const x = $('desl')?.scrollLeft || 0; pinta(m); $('desl').scrollLeft = x; }; // conserva la posición en celular
    const poner = (id, c) => {
      if (g.ok[c]) return; const r = L.find(x => x.id === id);
      if (id === c) { g.ok[c] = 1; g.sel = g.mal = null; refresca(`✓ <b>${r.n}</b>, ${r.rol}. ${r.para}`); }
      else { g.err++; g.sel = id; g.mal = [c, id]; refresca(`✕ Ese no es su lugar. Pista: ${r.pista}`); }
    };
    const mueve = b => {
      let x0, y0, mov = false, r;
      b.onpointerdown = e => { if (e.pointerType === 'touch' || e.button) return; x0 = e.clientX; y0 = e.clientY; mov = false; r = b.getBoundingClientRect(); b.setPointerCapture(e.pointerId); };
      b.onpointermove = e => { if (x0 === undefined) return; if (!mov && Math.hypot(e.clientX - x0, e.clientY - y0) > 6) { mov = true; b.classList.add('vuela'); } if (mov) { b.style.left = r.left + e.clientX - x0 + 'px'; b.style.top = r.top + e.clientY - y0 + 'px'; } };
      b.onpointerup = e => { if (x0 === undefined) return; x0 = undefined; if (mov) { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('.caj'); b.classList.remove('vuela'); b.removeAttribute('style'); if (t) poner(b.dataset.r, t.dataset.c); } };
      b.onpointercancel = () => { x0 = undefined; mov = false; b.classList.remove('vuela'); b.removeAttribute('style'); };
      b.onclick = () => { if (mov) { mov = false; return; } g.sel = b.dataset.r; g.mal = null; refresca('Ahora toca su círculo en la célula.'); };
    };
    pinta();
  } },

  diagnostico: { t: 'Evaluación inicial', s: 'Tu punto de partida', f: M => {
    const { $, K, esc, sig } = M, D = K.diagnostico;
    let x = M.mem.dx; try { x ??= JSON.parse(sessionStorage.getItem('mh-dx')); } catch {}
    x = M.mem.dx = x || { i: 0, p: { codigo: '', area: '', antig: '', nivel: '', tipo: '', momento: 'Inicial' }, s: {}, h: {}, a: {}, plata: {} };
    const nota = () => { try { sessionStorage.setItem('mh-dx', JSON.stringify(x)); } catch {} };
    const pesos = n => '$' + Math.round(n).toLocaleString('es-CO');
    const pantallas = () => [
      ['perfil'], ...D.saber.map((_, i) => ['saber', i]), ...D.hacer.map((_, i) => ['hacer', i]),
      ...(x.p.momento === 'Final' ? [] : [['area']]), ...(x.p.tipo === 'Ingreso nuevo' && x.p.momento !== 'Final' ? D.caso.p.map((_, i) => ['caso', i]) : []), ['fin']];
    const ve = d => { x.i += d; nota(); pinta(); scrollTo(0, 0); };
    const sel = (id, tx, op) => `<div><b id="l-${id}">${tx}</b><div class="chips" role="group" aria-labelledby="l-${id}">${op.map(o => `<button type="button" data-k="${id}" data-v="${o}" class="${x.p[id] === o ? 'on' : ''}" aria-pressed="${x.p[id] === o}">${o}</button>`).join('')}</div></div>`;
    const area = (id, ph) => `<textarea id="${id}" rows="7" style="font:500 16px/1.5 Montserrat,Arial,sans-serif;width:100%;padding:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)" placeholder="${ph}">${esc(x.a[id] || '')}</textarea>`;
    const pinta = () => {
      const P = pantallas(), [q, i] = P[x.i], E = $('esc'); E.onclick = null;
      const cab = `<div class="bar" style="margin:0 0 24px" role="progressbar" aria-valuenow="${x.i}" aria-valuemax="${P.length - 1}" aria-label="Avance"><i style="width:${x.i / (P.length - 1) * 100}%"></i></div><style>.bar[role]::after{display:none}</style>`;
      const nav = (t = 'Seguir') => `<div style="display:flex;gap:10px;align-items:end">${x.i ? '<button id="atras" style="font-size:18px;padding:14px 24px">Atrás</button>' : ''}${sig(t)}</div>`;
      const liga = () => { if ($('atras')) $('atras').onclick = () => ve(-1); };
      if (q === 'perfil') {
        E.innerHTML = `${cab}<h2>Conozcamos tu punto de partida</h2><p>Toda la empresa hace esta evaluación antes de empezar la misión. No es un examen para aprobar. Sirve para saber qué acompañamiento necesitas. Si no sabes algo, dilo: también es una respuesta útil.</p>
         <div style="display:grid;gap:16px;margin-top:20px"><div><label for="codigo"><b>Código de participante</b></label><br><input type="text" id="codigo" maxlength="20" autocomplete="off" value="${esc(x.p.codigo)}" placeholder="El que te asignó Gestión Humana"></div>
         ${sel('tipo', 'Eres…', ['Ingreso nuevo', 'Parte del equipo'])}${sel('antig', '¿Cuánto llevas en Evoforma?', ['Estoy ingresando', 'Menos de 1 año', '1 a 3 años', '4 a 7 años', '8 años o más'])}${sel('area', 'Tu célula', Object.keys(D.areas))}${sel('nivel', 'Nivel de tu cargo', D.niveles)}${sel('momento', 'Momento de la evaluación', ['Inicial', 'Final'])}</div>
         <div id="falta" aria-live="polite"></div>${sig('Empezar')}<p class="mut">En esta versión de prueba, tus respuestas quedan solo en este dispositivo. En el lanzamiento las verán Gestión Humana y tu líder para orientar tu formación.</p>`;
        $('codigo').oninput = e => { x.p.codigo = e.target.value.trim(); nota(); };
        E.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; x.p[b.dataset.k] = b.dataset.v; nota(); $('falta').innerHTML = ''; E.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-pressed', c === b); }); };
        $('sig').onclick = () => { const f = Object.entries({ codigo: 'código', tipo: 'tipo de participante', antig: 'antigüedad', area: 'célula', nivel: 'nivel' }).filter(([k]) => !x.p[k]).map(a => a[1]); if (f.length) $('falta').innerHTML = `<div class="aviso">Falta: ${f.join(', ')}.</div>`; else ve(1); };
      } else if (q === 'saber' || q === 'hacer') {
        const c = D[q][i], r = x[q === 'saber' ? 's' : 'h'], op = M.baraja(c.o.map((t, k) => [t, k]), M.rng(i * 37 + (q === 'saber' ? 5 : 91)));
        if (q === 'saber') op.push(['No lo sé todavía', -1]);
        E.innerHTML = `${cab}<p class="mut" style="margin:0">${q === 'saber' ? D.temas[c.t] : 'Situaciones de trabajo: elige lo que harías hoy'}</p><p class="grande" style="max-width:30ch;margin-top:6px">${c.q}</p><div class="ops" style="max-width:820px">${op.map(o => `<button data-o="${o[1]}" style="${r[i] === o[1] ? 'border-color:#ff3c00' : ''}">${o[0]}</button>`).join('')}</div><div style="margin-top:18px"><button id="atras">Atrás</button></div>`;
        E.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { r[i] = +b.dataset.o; ve(1); }); liga();
      } else if (q === 'area') {
        const a = D.areas[x.p.area];
        E.innerHTML = `${cab}<h2>${x.p.area}</h2><p>${a.ev}</p><p style="font-weight:700;font-size:19px;margin-top:20px"><label for="filtro">${a.f}</label></p>${area('filtro', 'Escribe tu respuesta')}<p style="font-weight:700;font-size:19px;margin-top:24px"><label for="mini">Reto de 20 minutos. ${a.m}</label></p>${area('mini', 'Puedes usar una lista')}${nav()}`;
        ['filtro', 'mini'].forEach(k => $(k).oninput = e => { x.a[k] = e.target.value; nota(); }); $('sig').onclick = () => ve(1); liga();
      } else if (q === 'caso') {
        const [k, t, s] = D.caso.p[i];
        E.innerHTML = `${cab}<div class="dos"><div><h2>${t}</h2><p>${s}</p>${k === 'plata' ? `${D.caso.rubros.map((r, n) => `<div class="rt" style="grid-template-columns:minmax(0,1fr) minmax(130px,220px);padding:8px 0"><label for="rb${n}"><b>${r}</b></label><input type="text" inputmode="numeric" id="rb${n}" data-rb="${n}" value="${x.plata[n] ? (+x.plata[n]).toLocaleString('es-CO') : ''}" placeholder="0" style="text-align:right"></div>`).join('')}<div class="aviso" id="suma" aria-live="polite"></div>` : area(k, 'Escribe tu respuesta')}${nav(i === 3 ? 'Terminar' : 'Seguir')}</div>
         <aside class="lado"><h3>El caso</h3><p>${D.caso.x}</p><p class="mut">Tienes 30 minutos para las cuatro partes.</p></aside></div>`;
        if (k === 'plata') {
          const suma = () => { const n = D.caso.rubros.reduce((a, _, j) => a + (+x.plata[j] || 0), 0), d = D.caso.tope - n; $('suma').textContent = `Llevas ${pesos(n)}. ${d >= 0 ? `Quedan ${pesos(d)}.` : `Te pasaste por ${pesos(-d)}.`}`; };
          E.querySelectorAll('[data-rb]').forEach(b => b.oninput = () => { const v = b.value.replace(/\D/g, '').slice(0, 9); x.plata[b.dataset.rb] = +v; b.value = v ? (+v).toLocaleString('es-CO') : ''; nota(); suma(); }); suma();
        } else $(k).oninput = e => { x.a[k] = e.target.value; nota(); };
        $('sig').onclick = () => ve(1); liga();
      } else {
        const r = { v: 1, at: Date.now(), ...JSON.parse(JSON.stringify({ p: x.p, s: x.s, h: x.h, a: x.a, plata: x.plata })), rev: {} }, T = M.saberDe(r);
        E.innerHTML = `${cab}<h2>Gracias. Este es tu punto de partida</h2><div class="meds full" style="margin:24px 0">${Object.keys(D.temas).map(t => `<div class="med"><b><span>${D.temas[t]}</span><span>${T[t]} %</span></b><div class="bar" role="presentation"><i style="width:${T[t]}%"></i></div></div>`).join('')}</div>
         <p>Tus respuestas a las situaciones y casos las revisa tu líder contigo. Lo que falte es justo lo que trabajaremos en la página del ADN y en Misión Horizonte.</p><p id="guardado" class="mut" aria-live="polite">Guardando…</p>${sig('Seguir: conocer la Gran Célula')} ${sig('Volver al inicio', 'ini')}`;
        $('ini').style.cssText += ';background:transparent;color:inherit;border-color:var(--line)';
        const otra = () => { M.mem.dx = null; try { sessionStorage.removeItem('mh-dx'); } catch {} };
        $('sig').onclick = () => { otra(); location.hash = 'recorrido'; }; $('ini').onclick = () => { otra(); M.irInicio(); };
        M.hecho(1); if (!x.id) { x.id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); nota(); }
        M.guardaDx(x.id, r).then(ok => { const e = $('guardado'); if (e) e.textContent = ok ? 'Tu evaluación quedó guardada para Gestión Humana.' : 'Quedó guardada solo en este dispositivo.'; });
      }
    };
    if (x.i >= pantallas().length) x.i = 0; pinta();
  } },

  revision: { t: 'Revisión de resultados', s: 'Para Gestión Humana y líderes', f: async M => {
    const { $, K, esc } = M, D = K.diagnostico; $('esc').onclick = null; $('esc').innerHTML = '<p>Cargando resultados…</p>';
    const L = (await M.leeDx()).sort((a, b) => b[1].at - a[1].at); let id = null, borra = false;
    if (location.hash !== '#revision') return;
    const nivel = (r, h) => { const i = D.hacer.findIndex(a => a.id === h), a = r.h[i]; return r.rev[h] || (a === undefined ? 0 : a + 1); };
    const prom = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    const barra = (n, v, max, tx) => `<div class="med" style="margin-top:14px"><b><span>${n}</span><span style="font-size:18px">${tx}</span></b><div class="bar sm"><i style="width:${v / max * 100}%"></i></div></div>`;
    const pinta = () => {
      if (!L.length) { $('esc').innerHTML = `<h2>Todavía no hay evaluaciones</h2><p>Aparecerán aquí cuando alguien termine la suya.</p><button class="pri" id="ir">Hacer una evaluación de prueba</button>`; $('ir').onclick = () => { location.hash = 'diagnostico'; }; return; }
      const r = id && L.find(a => a[0] === id)[1], et = '<style>.gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:32px;margin-top:24px}.sm::after{display:none}.lst{display:grid;gap:8px;margin-top:14px}.lst button{text-align:left;font-weight:600}.lst .on{border-color:#ff3c00;border-width:3px}.lst small{display:block;font-weight:500;color:var(--mut);font-size:14px}.res{white-space:pre-wrap;overflow-wrap:anywhere;border-left:6px solid var(--line);padding-left:12px}</style>';
      const lista = `<aside><h3>${L.length} ${L.length === 1 ? 'evaluación' : 'evaluaciones'}</h3><div class="lst"><button data-id="" class="${id ? '' : 'on'}">Resumen del grupo</button>${L.map(([k, a]) => `<button data-id="${esc(k)}" class="${k === id ? 'on' : ''}">${esc(a.p.codigo)}<small>${esc(a.p.area)}, ${esc(a.p.momento.toLowerCase())}, ${new Date(a.at).toLocaleDateString('es-CO')}</small></button>`).join('')}</div></aside>`;
      let cuerpo;
      if (!r) {
        const G = ['Inicial', 'Final'].map(m => L.filter(a => a[1].p.momento === m).map(a => a[1]));
        cuerpo = `<h2>Así está el grupo</h2><div class="gr">${G.map((g, i) => `<section><h3>${['Al inicio', 'Al final'][i]} (${g.length})</h3>${g.length ? Object.keys(D.temas).map(t => { const v = Math.round(prom(g.map(a => M.saberDe(a)[t]))); return barra(D.temas[t], v, 100, v + ' %'); }).join('') + D.hacer.map(h => { const v = prom(g.map(a => nivel(a, h.id)).filter(Boolean)) || 0; return barra(h.n, v, 4, v.toFixed(1).replace('.', ',') + ' de 4'); }).join('') : '<p>Sin datos todavía.</p>'}</section>`).join('')}</div>`;
      } else {
        const T = M.saberDe(r), esp = D.niveles.indexOf(r.p.nivel) + 1, n = Object.fromEntries(D.hacer.map(h => [h.id, nivel(r, h.id)])), R = D.ruta, u = [];
        if (n.brief >= 3 && Math.min(n.rigor, n.presupuesto) <= 2) u.push(R.ideas); if (Math.min(n.rigor, n.presupuesto) >= 3 && n.brief <= 2) u.push(R.ejecuta); if (n.temple === 1) u.push(R.bloqueo);
        for (const t in D.temas) if (T[t] < 60) u.push(R[t]);
        const ab = [['filtro', D.areas[r.p.area]?.f], ['mini', D.areas[r.p.area]?.m], ...D.caso.p.filter(c => c[0] !== 'plata').map(c => [c[0], c[1]])].filter(a => r.a[a[0]]), tot = Object.values(r.plata).reduce((a, b) => a + b, 0);
        cuerpo = `<h2>${esc(r.p.codigo)}</h2><p>${esc(r.p.area)}. ${esc(r.p.nivel)}. ${esc(r.p.tipo)}, ${esc(r.p.antig.toLowerCase())}.</p>
         ${Object.keys(D.temas).map(t => barra(D.temas[t], T[t], 100, T[t] + ' %')).join('')}
         <h3 style="margin-top:32px">Matriz de evaluación</h3><p>El nivel marcado viene de sus respuestas. Confírmalo o cámbialo después de conversar. Para su cargo se espera nivel ${esp}.</p>
         ${D.hacer.map(h => `<div style="border-top:2px solid var(--line);padding:12px 0"><b>${h.n}</b>${n[h.id] && n[h.id] < esp ? ' <span style="color:var(--txo);font-weight:700">Por fortalecer</span>' : ''}<br><span class="mut">${h.clave}</span><div class="chips">${[1, 2, 3, 4].map(v => `<button data-h="${h.id}" data-v="${v}" class="${n[h.id] === v ? 'on' : ''}" aria-pressed="${n[h.id] === v}" title="${D.escala[v - 1]}" aria-label="Nivel ${v}: ${D.escala[v - 1]}">${v}</button>`).join('')}<span style="align-self:center">${D.escala[n[h.id] - 1] || 'Sin respuesta'}${r.rev[h.id] ? ' (confirmado)' : ''}</span></div></div>`).join('')}
         <h3 style="margin-top:28px">Ruta de formación sugerida</h3>${u.length ? u.map(a => `<div class="aviso">${a[0]}<br><span style="font-weight:500">${a[1]}</span></div>`).join('') : '<p>Sin alertas. Puede seguir la ruta de formación de su célula.</p>'}
         ${ab.length || tot ? '<h3 style="margin-top:28px">Respuestas abiertas</h3>' : ''}${ab.map(a => `<p><b>${a[1]}</b></p><p class="res">${esc(r.a[a[0]])}</p>`).join('')}
         ${tot ? `<p><b>Presupuesto del caso</b></p><p class="res">${D.caso.rubros.map((b, i) => `${b}: $${(r.plata[i] || 0).toLocaleString('es-CO')}`).join('\n')}\nTotal: $${tot.toLocaleString('es-CO')} de $${D.caso.tope.toLocaleString('es-CO')}${tot > D.caso.tope ? ' (se pasó del tope)' : ''}</p>` : ''}
         <button id="borrar" style="margin-top:24px">${borra ? 'Confirmar: borrar esta evaluación' : 'Borrar esta evaluación'}</button>`;
      }
      $('esc').innerHTML = `${et}<div class="dos" style="${innerWidth > 860 ? 'grid-template-columns:260px minmax(0,1fr)' : ''}">${lista}<div>${cuerpo}</div></div>`;
      $('esc').querySelectorAll('[data-id]').forEach(b => b.onclick = () => { id = b.dataset.id || null; borra = false; pinta(); });
      $('esc').querySelectorAll('[data-h]').forEach(b => b.onclick = () => { r.rev[b.dataset.h] = +b.dataset.v; M.guardaDx(id, r); pinta(); });
      if ($('borrar')) $('borrar').onclick = () => { if (!borra) { borra = true; return pinta(); } M.borraDx(id); L.splice(L.findIndex(a => a[0] === id), 1); id = null; borra = false; pinta(); };
    };
    pinta();
  } }
};
