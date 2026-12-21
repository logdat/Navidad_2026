// Lo que aparece dentro de cada regalo: un dibujo por cosa y su animación en grande.
// Hallazgos.mini(id)  -> el dibujo quieto (para la caja abierta y la guirnalda).
// Hallazgos.escena({ id, caja, premio, destino, alTerminar }) -> el show a pantalla completa.
(() => {
  let n = 0; // para que los filtros y máscaras no repitan id

  const ojos = (x1, x2, y, r = 5.5) => `
    <g class="ojos"><circle cx="${x1}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff"/>
      <g class="pupilas"><circle cx="${x1}" cy="${y + 1}" r="${r * .5}" fill="#1b1b1b"/><circle cx="${x2}" cy="${y + 1}" r="${r * .5}" fill="#1b1b1b"/></g></g>`;

  const galletaEntera = `
    <circle cx="56" cy="62" r="40" fill="#b9783a"/><circle cx="56" cy="60" r="38" fill="#dba160"/>
    <g fill="#5a3213"><circle cx="40" cy="44" r="5"/><circle cx="62" cy="38" r="4"/><circle cx="34" cy="68" r="4.5"/><circle cx="56" cy="62" r="5.5"/><circle cx="50" cy="86" r="4.5"/><circle cx="74" cy="82" r="4"/><circle cx="78" cy="58" r="4.5"/></g>`;

  const DIBUJOS = {
    // Caja vacía: se abren las tapas y sale volando una polilla.
    caja: () => `
      <path d="M26 54l13-11h42l13 11z" fill="#6e4a26"/>
      <path class="solapa si" d="M26 54L6 42l28-6 20 18z" fill="#d1a873"/>
      <path class="solapa sd" d="M94 54l20-12-28-6-20 18z" fill="#c49a63"/>
      <rect x="26" y="54" width="68" height="50" rx="2" fill="#b98a55"/><rect x="54" y="54" width="12" height="22" fill="#e4c896"/>
      <g class="polilla solo-escena"><path class="ala a1" d="M60 30c-14-14-24-2-16 6 4 4 12 2 16-2z" fill="#f3ead2"/><path class="ala a2" d="M60 30c14-14 24-2 16 6-4 4-12 2-16-2z" fill="#f3ead2"/><ellipse cx="60" cy="32" rx="2.6" ry="7" fill="#8f6538"/></g>`,

    // Rollo de papel que se desenrolla hacia abajo.
    papel: () => `
      <g class="hoja-papel"><path d="M24 28h72v74l-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6z" fill="#c8102e"/>
        <g fill="#f4d58a">${[38, 54, 70, 86].map((y, f) => [34, 50, 66, 82].map(x => `<circle cx="${x + (f % 2 ? 6 : 0)}" cy="${y}" r="3"/>`).join("")).join("")}</g></g>
      <g class="rollo"><rect x="14" y="14" width="92" height="20" rx="10" fill="#a50f26"/><g fill="#f4d58a"><circle cx="34" cy="21" r="2.4"/><circle cx="50" cy="27" r="2.4"/><circle cx="66" cy="21" r="2.4"/><circle cx="82" cy="27" r="2.4"/></g><ellipse cx="102" cy="24" rx="6" ry="10" fill="#f3ead2"/><ellipse cx="102" cy="24" rx="2.4" ry="4.4" fill="#b98a55"/></g>`,

    // La cinta se dibuja sola hasta quedar hecha un moño.
    cinta: () => `
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g stroke="#c48a14" stroke-width="13"><path class="trazo t2" pathLength="1" d="M60 58C54 78 44 90 30 106"/><path class="trazo t2" pathLength="1" d="M60 58c6 20 16 32 30 48"/></g>
        <path class="trazo t1" pathLength="1" stroke="#e9b949" stroke-width="13" d="M60 58C36 12 4 26 14 48c7 16 32 14 46 10C84 12 116 26 106 48 99 64 74 62 60 58"/>
      </g>
      <circle class="nudo" cx="60" cy="58" r="10" fill="#c48a14"/>`,

    // La tarjeta con su nombre, colgando y balanceándose.
    nombre: () => `
      <g class="cuelga"><path d="M60 2v30" stroke="#f4d58a" stroke-width="2.5"/>
        <path d="M34 26h52l16 18v52H18V44z" fill="#f3ead2" stroke="#b89a5e" stroke-width="2"/><circle cx="60" cy="37" r="4.5" fill="#0f4d3a"/>
        <text class="amor" x="60" y="72" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="34" fill="#8f0b20">Amor</text>
        <path class="corazoncito" d="M60 91s-7-4-7-8.5c0-4.5 5-5 7-1.5 2-3.5 7-3 7 1.5 0 4.5-7 8.5-7 8.5z" fill="#c8102e"/></g>`,

    // El regalo a oscuras: solo una sombra borrosa.
    regalo: () => { const id = "sombra" + (++n); return `
      <defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <circle cx="60" cy="62" r="50" fill="#f4d58a" opacity=".3"/>
      <g class="sombra"><g filter="url(#${id})" fill="#0b0b0b"><rect x="28" y="42" width="64" height="54" rx="8"/><rect x="23" y="32" width="74" height="16" rx="6"/></g></g>
      <g fill="#fff3cf"><path class="destello" d="M22 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path class="destello d2" d="M100 14l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/><path class="destello d3" d="M102 84l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/></g>`; },

    // Calcetín solitario: mira para todos lados buscando a su par.
    calcetin: () => `
      <g class="bicho"><path d="M36 18h34v42c0 7 5 11 16 14 17 5 15 30-3 30H54c-12 0-18-7-18-18z" fill="#c8102e"/>
        <path d="M36 58h34v2c0 3 1 5 2 7H36zM36 76h47l3-2c3 1 6 2 8 4l-6 8H36z" fill="#f3ead2"/>
        <path d="M84 104c18 0 20-24 4-30-8 6-10 20-4 30z" fill="#e9b949"/>
        <rect x="31" y="10" width="44" height="15" rx="7" fill="#fbf6ec"/>
        ${ojos(46, 61, 36)}<path d="M48 51q5.5-5 11 0" stroke="#5a1020" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path class="lagrima solo-escena" d="M66 42c3 5 4 6 4 8a4 4 0 0 1-8 0c0-2 1-3 4-8z" fill="#9fd0f0"/></g>`,

    // Carbón: cae pesado, levanta hollín y pestañea.
    carbon: () => `
      <g class="hollin solo-escena" fill="#8d8d8d"><circle class="h1" cx="28" cy="98" r="11"/><circle class="h2" cx="92" cy="98" r="12"/><circle class="h3" cx="46" cy="102" r="8"/><circle class="h4" cx="76" cy="102" r="8"/></g>
      <g class="bicho"><path d="M24 70l12-32 26-14 28 12 12 32-14 28-34 8-26-12z" fill="#2c2c2e"/>
        <path d="M36 38l26-14 4 24-22 10z" fill="#58585c"/><path d="M62 24l28 12-8 18-16-6z" fill="#454549"/><path d="M88 96l14-28-20-14-8 26z" fill="#1c1c1e"/><path d="M28 92l-4-22 20-12 6 28z" fill="#3b3b3f"/>
        ${ojos(52, 74, 64, 7)}<path d="M56 80q7 6 14 0" stroke="#d6d6d6" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>`,

    // Galleta: Rodolfo se asoma y la muerde dos veces.
    galleta: () => { const a = "mord" + (++n), b = "mord" + (++n); return `
      <defs>
        <mask id="${a}"><rect width="120" height="120" fill="#fff"/><g fill="#000"><circle cx="92" cy="40" r="11"/><circle cx="98" cy="56" r="11"/><circle cx="82" cy="27" r="9"/></g></mask>
        <mask id="${b}"><rect width="120" height="120" fill="#fff"/><g fill="#000"><circle cx="92" cy="40" r="11"/><circle cx="98" cy="56" r="11"/><circle cx="82" cy="27" r="9"/><circle cx="78" cy="48" r="11"/><circle cx="84" cy="66" r="11"/><circle cx="94" cy="78" r="11"/></g></mask>
      </defs>
      <g class="g-entera solo-escena">${galletaEntera}</g><g class="g-uno solo-escena" mask="url(#${a})">${galletaEntera}</g><g class="g-dos" mask="url(#${b})">${galletaEntera}</g>
      <g class="migas solo-escena" fill="#dba160"><circle class="m1" cx="84" cy="54" r="3"/><circle class="m2" cx="88" cy="60" r="2.2"/><circle class="m3" cx="80" cy="60" r="2.6"/><circle class="m4" cx="86" cy="48" r="2"/></g>
      <g class="rodolfo solo-escena">
        <path d="M128 26c-4-10-2-18-8-24M126 16l-10-2M146 26c4-10 2-18 8-24M148 16l10-2" stroke="#6e4220" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M118 36l-14-6 8 14zM156 36l14-6-8 14z" fill="#8f5a2a"/><ellipse cx="137" cy="44" rx="22" ry="24" fill="#a0693a"/>
        <ellipse cx="124" cy="58" rx="19" ry="14" fill="#c79566"/><circle cx="128" cy="38" r="3.4" fill="#1b1b1b"/><circle cx="144" cy="38" r="3.4" fill="#1b1b1b"/>
        <path d="M112 64q9 6 20 1" stroke="#6e4220" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="110" cy="52" r="8" fill="#e01b3c"/><circle cx="107.5" cy="49" r="2.4" fill="#ffb3c0"/>
      </g>`; },

    // Cascabel: se columpia y suena (se ven las ondas).
    cascabel: () => `
      <g class="ondas solo-escena" fill="none" stroke="#f4d58a" stroke-width="4" stroke-linecap="round"><path class="o1" d="M14 46c-6 10-6 24 0 34"/><path class="o2" d="M2 38c-10 16-10 34 0 50"/><path class="o1" d="M106 46c6 10 6 24 0 34"/><path class="o2" d="M118 38c10 16 10 34 0 50"/></g>
      <g class="campana"><circle cx="60" cy="66" r="36" fill="#e9b949"/><path d="M36 44c8-10 20-13 28-11-14 3-22 11-26 22z" fill="#fbe6a8"/>
        <path d="M24 64c22 8 50 8 72 0v7c-22 8-50 8-72 0z" fill="#c48a14"/>
        <path d="M60 78v14" stroke="#5a3a08" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="94" r="5.5" fill="#5a3a08"/><circle cx="42" cy="84" r="4.5" fill="#5a3a08"/><circle cx="78" cy="84" r="4.5" fill="#5a3a08"/>
        <path d="M60 28C44 8 26 14 32 26c4 8 18 6 28 2zM60 28c16-20 34-14 28-2-4 8-18 6-28 2z" fill="#c8102e"/><circle cx="60" cy="27" r="6" fill="#8f0b20"/></g>`
  };

  const mini = id => `<svg class="mini c-${id}" viewBox="0 0 120 120" aria-hidden="true">${DIBUJOS[id]()}</svg>`;

  // Cuánto dura cada show (ms). Se puede saltar tocando o con cualquier tecla.
  const DURA = { caja: 2900, papel: 2600, cinta: 2700, nombre: 3000, regalo: 2700, calcetin: 3300, carbon: 2900, galleta: 3700, cascabel: 2900 };

  function escena({ id, caja, premio, destino, alTerminar }) {
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const capa = document.createElement("div");
    capa.className = `escenario e-${id} ${premio ? "premio" : "travesura"}`;
    capa.setAttribute("aria-hidden", "true"); // el resultado se anuncia después, en el aviso del juego
    capa.innerHTML = `
      <div class="tarima">
        <div class="rayo"></div>
        <div class="sube"><svg class="cosa c-${id}" viewBox="0 0 120 120">${DIBUJOS[id]()}</svg></div>
        <div class="cajota">${caja}</div>
        ${premio ? `<div class="polvo">${Array.from({ length: 14 }, (_, i) => {
          const a = Math.PI * (1.08 + (i / 13) * .84), r = 130 + (i % 3) * 38;
          return `<i style="--x:${Math.round(Math.cos(a) * r)}px;--y:${Math.round(Math.sin(a) * r * 1.35)}px;--d:${(i % 5) * 45}ms"></i>`;
        }).join("")}</div>` : ""}
      </div>`;
    document.body.appendChild(capa);

    let cerrada = false;
    const nace = Date.now();
    const cierra = () => {
      if (cerrada) return;
      cerrada = true;
      clearTimeout(reloj);
      document.removeEventListener("keydown", tecla);
      const sube = capa.querySelector(".sube");
      if (premio && destino && !quieto) { // la pieza vuela hasta el regalo que se está armando
        const a = sube.getBoundingClientRect(), b = destino.getBoundingClientRect();
        sube.style.setProperty("--fx", (b.left + b.width / 2 - a.left - a.width / 2) + "px");
        sube.style.setProperty("--fy", (b.top + b.height / 2 - a.top - a.height / 2) + "px");
      }
      capa.classList.add("cierra");
      setTimeout(() => { capa.remove(); alTerminar(); }, quieto ? 200 : 480);
    };
    const salta = () => { if (Date.now() - nace > 400) cierra(); };
    const tecla = e => { if (e.key === "Tab") return; e.preventDefault(); salta(); };
    const reloj = setTimeout(cierra, quieto ? 1900 : DURA[id]);
    capa.addEventListener("click", salta);
    document.addEventListener("keydown", tecla);
  }

  window.Hallazgos = { mini, escena };
})();
