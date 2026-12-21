// Juego de Amor: «Ayuda al viejito pascuero a buscar tu regalo».
// Debora abre cajas para ir armando su regalo (caja, papel, cinta y su nombre),
// con intentos limitados. Al completarlo sale la sorpresa y luego lo guarda en el saco.
// Se arranca desde index.html con window.Juego.start().
(() => {
  const GUARDA = "juego-amor-v3";
  const INTENTOS = 3; // equivocaciones permitidas antes de que el viejito ayude

  const PIEZAS = [
    { id: "caja", nombre: "la caja", aviso: "¡Encontraste la caja! Está vacía… falta envolverla." },
    { id: "papel", nombre: "el papel", aviso: "¡El papel de regalo! Ya va tomando forma." },
    { id: "cinta", nombre: "la cinta", aviso: "¡La cinta! Solo falta una cosa…" },
    { id: "nombre", nombre: "tu nombre", aviso: "¡Tu nombre! Ahora sí es tuyo… pero falta lo más importante." },
    { id: "regalo", nombre: "el regalo", aviso: "¡Ahí está tu regalo! Pero está a oscuras…" }
  ];

  const N = 5; // piezas: caja, papel, cinta, nombre y el regalo (a oscuras)

  const SORPRESAS = [
    "un calcetín solitario",
    "carbón (no es para ti)",
    "una galleta mordida por Rodolfo",
    "un cascabel perdido"
  ];

  const TRAVESURAS = ["calcetin", "carbon", "galleta", "cascabel"]; // dibujo de cada sorpresa (hallazgos.js)
  const dibujo = q => q < N ? null : TRAVESURAS[q - N];

  const COLORES = [
    ["#c8102e", "#e9b949"], ["#e9b949", "#c8102e"], ["#f3ead2", "#0f4d3a"],
    ["#2f6fb0", "#f3ead2"], ["#c8102e", "#f3ead2"], ["#8a5cc2", "#e9b949"],
    ["#e9b949", "#0f4d3a"], ["#f3ead2", "#c8102e"], ["#2f6fb0", "#e9b949"]
  ];

  // ---------- dibujos ----------
  const caja = ([cuerpo, cinta]) => `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="14" y="40" width="72" height="54" rx="4" fill="${cuerpo}"/>
      <rect x="45" y="40" width="10" height="54" fill="${cinta}"/>
      <g class="tapa">
        <rect x="8" y="26" width="84" height="18" rx="4" fill="${cuerpo}"/>
        <rect x="8" y="26" width="84" height="18" rx="4" fill="#000" opacity=".12"/>
        <rect x="45" y="26" width="10" height="18" fill="${cinta}"/>
        <path d="M50 26c-14-18-30-14-25-3 3 7 15 5 25 3zM50 26c14-18 30-14 25-3-3 7-15 5-25 3z" fill="${cinta}"/>
      </g>
    </svg>`;

  // El regalo que se va armando: cada pieza es una capa.
  const regalo = (n, nueva = -1) => {
    const c = i => `p${i < n ? " on" : ""}${i === nueva ? " nueva" : ""}`;
    return `
    <svg class="regalo" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <pattern id="puntos" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#c8102e"/><circle cx="5" cy="5" r="1.6" fill="#f4d58a"/>
        </pattern>
      </defs>
      <ellipse cx="50" cy="95" rx="34" ry="3.5" fill="#000" opacity=".25"/>
      <g class="${c(0)}">
        <path d="M18 44h64v48H18z" fill="#b98a55"/><path d="M18 44h64v8H18z" fill="#8f6538"/>
        <path d="M18 44l-8-12h64l8 12z" fill="#d1a873"/>
      </g>
      <g class="${c(1)}">
        <rect x="16" y="40" width="68" height="54" rx="3" fill="url(#puntos)"/>
        <rect x="12" y="32" width="76" height="14" rx="3" fill="url(#puntos)"/>
        <rect x="12" y="32" width="76" height="14" rx="3" fill="#000" opacity=".12"/>
      </g>
      <g class="${c(2)}">
        <rect x="45" y="32" width="10" height="62" fill="#e9b949"/>
        <rect x="16" y="60" width="68" height="9" fill="#e9b949"/>
        <path d="M50 32c-16-20-34-15-28-3 4 8 17 6 28 3zM50 32c16-20 34-15 28 3-4 8-17 6-28 3z" fill="#e9b949" stroke="#c48a14" stroke-width="1.5"/>
        <circle cx="50" cy="31" r="5" fill="#c48a14"/>
      </g>
      <g class="${c(3)}">
        <path d="M55 38c8 6 14 14 16 22" stroke="#f4d58a" stroke-width="1.2" fill="none"/>
        <g transform="rotate(14 74 70)">
          <path d="M62 60h24v18H62l-6-9z" fill="#f3ead2" stroke="#b89a5e" stroke-width="1"/>
          <circle cx="60" cy="69" r="1.8" fill="#b89a5e"/>
          <text x="74" y="72.5" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="9.5" fill="#8f0b20">Amor</text>
        </g>
      </g>
    </svg>`;
  };

  // El regalo a oscuras: una caja negra difuminada, para que no se adivine qué es.
  let nMisterio = 0;
  const misterio = (clase = "") => {
    const id = "difumina" + (++nMisterio);
    return `
    <svg class="misterio ${clase}" viewBox="0 0 100 100" aria-hidden="true">
      <defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter></defs>
      <circle cx="50" cy="54" r="44" fill="#f4d58a" opacity=".16"/>
      <g filter="url(#${id})" fill="#0b0b0b">
        <rect x="22" y="34" width="56" height="50" rx="8"/>
        <rect x="18" y="26" width="64" height="14" rx="6"/>
      </g>
      ${clase.includes("chico") ? "" : `<text x="50" y="72" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="40" fill="#e9b949">?</text>`}
      <path d="M80 20l2 5 5 .5-4 3.5 1 5-4-2.5-4 2.5 1-5-4-3.5 5-.5z" fill="#f4d58a" class="brillo"/>
      <path d="M16 68l1.5 3.5 3.5.4-2.7 2.4.8 3.5-3.1-1.8-3.1 1.8.8-3.5-2.7-2.4 3.5-.4z" fill="#f4d58a" class="brillo b2"/>
    </svg>`;
  };

  // Cada intento es un corazón en dos mitades, para que se pueda partir.
  const corazon = gastada => `<svg viewBox="0 0 24 24" class="${gastada ? "gastada" : ""}" aria-hidden="true">
    <path class="hueco" d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21z"/>
    <path class="mitad mi" d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.5 1.1 5 3L10 11l3.5 3.5-3 3.5z"/>
    <path class="mitad md" d="M12 7.5c1.5-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21l-1.5-3 3-3.5L10 11z"/></svg>`;

  // Guirnalda: una esfera por cosa que falta; al encontrarla se enciende con su dibujo.
  const ESFERAS = [[23, 17, "#0f6b4f"], [69, 27, "#2f6fb0"], [115, 30, "#a50f26"], [161, 27, "#6a45a3"], [207, 17, "#c48a14"]];
  const guirnalda = (n, nueva = -1) => `
    <svg class="guirnalda" viewBox="0 0 230 78" role="img" aria-label="Llevas ${n} de ${N}${n ? ": " + PIEZAS.slice(0, n).map(p => p.nombre).join(", ") : ""}">
      <path d="M0 6Q115 54 230 6" fill="none" stroke="#6f8f7f" stroke-width="2.5"/>
      ${ESFERAS.map(([x, y, c], i) => `
      <g class="esfera${i < n ? " on" : i === n ? " sigue" : ""}${i === nueva ? " nueva" : ""}" style="--c:${c};transform-origin:${x}px ${y}px">
        <circle class="luz" cx="${x}" cy="${y + 25}" r="24"/>
        <rect class="tapita" x="${x - 4}" y="${y}" width="8" height="8" rx="2"/><circle class="bola" cx="${x}" cy="${y + 25}" r="18"/>
        ${i < n ? window.Hallazgos.mini(PIEZAS[i].id).replace("<svg ", `<svg x="${x - 14}" y="${y + 11}" width="28" height="28" `) : ""}
      </g>`).join("")}
    </svg>`;

  const ESCENA = `
    <svg class="busca" viewBox="0 0 300 170" aria-hidden="true">
      <g class="torso">
        <path d="M108 120c0-34 18-52 42-52s42 18 42 52z" fill="#c8102e"/>
        <g class="brazo bi"><path d="M110 92c-16-10-26-26-28-40" stroke="#b5142d" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="82" cy="50" r="9" fill="#1b1b1b"/></g>
        <g class="brazo bd"><path d="M190 92c16-10 26-26 28-40" stroke="#b5142d" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="218" cy="50" r="9" fill="#1b1b1b"/></g>
        <g class="cara">
          <circle cx="150" cy="58" r="24" fill="#f3c7a4"/>
          <path d="M124 60c0 30 12 46 26 46s26-16 26-46c-7 8-15 11-26 11s-19-3-26-11z" fill="#fbf6ec"/>
          <path class="boca-feliz" d="M139 74q11 14 22 0z" fill="#8f0b20"/><ellipse class="boca-ups" cx="150" cy="79" rx="4.5" ry="5.5" fill="#8f0b20"/>
          <circle cx="150" cy="63" r="5" fill="#e79a86"/>
          <g class="ojos-s"><ellipse cx="141" cy="54" rx="2.6" ry="3.2" fill="#2a1a0c"/><ellipse cx="159" cy="54" rx="2.6" ry="3.2" fill="#2a1a0c"/></g>
          <path class="ojos-feliz" d="M137 56q4-5 8 0M155 56q4-5 8 0" stroke="#2a1a0c" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <g class="gorro">
            <path d="M126 44c4-24 20-34 36-32 12 2 22 12 28 28l-9 2c-4-10-9-15-14-17 0 8-2 13-6 19z" fill="#c8102e"/>
            <rect x="123" y="38" width="56" height="13" rx="6.5" fill="#fbf6ec"/><circle cx="190" cy="42" r="7" fill="#fbf6ec"/>
          </g>
        </g>
      </g>
      <g class="vuela v1"><rect x="140" y="100" width="22" height="18" rx="2" fill="#e9b949"/><rect x="149" y="100" width="4" height="18" fill="#c8102e"/></g>
      <g class="vuela v2"><rect x="146" y="100" width="20" height="20" rx="2" fill="#2f6fb0"/><rect x="154" y="100" width="4" height="20" fill="#f3ead2"/></g>
      <g class="vuela v3"><rect x="138" y="102" width="18" height="16" rx="2" fill="#8a5cc2"/><rect x="145" y="102" width="4" height="16" fill="#e9b949"/></g>
      <g>
        <rect x="40" y="116" width="58" height="46" rx="4" fill="#c8102e"/><rect x="65" y="116" width="8" height="46" fill="#e9b949"/>
        <rect x="200" y="112" width="62" height="50" rx="4" fill="#2f6fb0"/><rect x="227" y="112" width="8" height="50" fill="#f3ead2"/>
        <rect x="92" y="108" width="54" height="54" rx="4" fill="#e9b949"/><rect x="115" y="108" width="8" height="54" fill="#c8102e"/>
        <rect x="146" y="114" width="58" height="48" rx="4" fill="#f3ead2"/><rect x="171" y="114" width="8" height="48" fill="#0f4d3a"/>
        <rect x="70" y="90" width="44" height="30" rx="4" fill="#8a5cc2"/><rect x="88" y="90" width="8" height="30" fill="#e9b949"/>
        <rect x="180" y="92" width="46" height="26" rx="4" fill="#c8102e"/><rect x="199" y="92" width="8" height="26" fill="#f3ead2"/>
        <rect x="118" y="96" width="60" height="18" rx="4" fill="#0f4d3a" stroke="#e9b949" stroke-width="2"/>
      </g>
      <ellipse cx="150" cy="164" rx="130" ry="6" fill="#000" opacity=".25"/>
    </svg>`;

  // Viejito pascuero contento (para guardar el regalo).
  const SANTA_FELIZ = `
    <svg class="santa2" viewBox="0 0 150 210" aria-hidden="true">
      <ellipse cx="75" cy="205" rx="52" ry="5" fill="#000" opacity=".25"/>
      <g class="salto">
        <rect x="42" y="170" width="24" height="30" rx="6" fill="#a50f26"/><rect x="84" y="170" width="24" height="30" rx="6" fill="#a50f26"/>
        <path d="M36 196h32v8H32c-4 0-4-8 4-8zM82 196h32c8 0 8 8 4 8H82z" fill="#1b1b1b"/>
        <path d="M30 120c0-30 20-48 45-48s45 18 45 48v44c0 10-8 14-18 14H48c-10 0-18-4-18-14z" fill="#c8102e"/>
        <rect x="69" y="76" width="12" height="102" rx="6" fill="#fbf6ec"/>
        <rect x="30" y="140" width="90" height="13" fill="#1b1b1b"/><rect x="66" y="138" width="18" height="17" rx="2" fill="none" stroke="#e9b949" stroke-width="3"/>
        <path d="M34 98c-14-10-20-26-18-40" stroke="#b5142d" stroke-width="15" stroke-linecap="round" fill="none"/>
        <path d="M116 98c14-10 20-26 18-40" stroke="#b5142d" stroke-width="15" stroke-linecap="round" fill="none"/>
        <circle cx="16" cy="54" r="9" fill="#1b1b1b"/><circle cx="134" cy="54" r="9" fill="#1b1b1b"/>
        <circle cx="75" cy="52" r="24" fill="#f3c7a4"/>
        <path d="M49 54c0 30 12 46 26 46s26-16 26-46c-7 8-15 11-26 11s-19-3-26-11z" fill="#fbf6ec"/>
        <path d="M64 70q11 9 22 0" stroke="#8f0b20" stroke-width="3" stroke-linecap="round" fill="none"/>
        <circle cx="75" cy="58" r="5" fill="#e79a86"/>
        <path d="M63 47q4-4 8 0M79 47q4-4 8 0" stroke="#2a1a0c" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <path d="M51 38c4-24 20-34 36-32 12 2 22 12 28 28l-9 2c-4-10-9-15-14-17 0 8-2 13-6 19z" fill="#c8102e"/>
        <rect x="48" y="32" width="56" height="13" rx="6.5" fill="#fbf6ec"/>
        <circle cx="115" cy="36" r="7" fill="#fbf6ec"/>
      </g>
    </svg>`;

  const SACO = `
    <svg class="saco" viewBox="0 0 150 170" aria-hidden="true">
      <ellipse cx="75" cy="165" rx="56" ry="5" fill="#000" opacity=".25"/>
      <path d="M22 160c-12-40 4-80 28-96h50c24 16 40 56 28 96z" fill="#8f5a2a"/>
      <path d="M40 150c-6-28 2-56 18-74" stroke="#6e4220" stroke-width="3" fill="none" opacity=".6"/>
      <g class="boca">
        <ellipse cx="75" cy="62" rx="34" ry="11" fill="#3d2410"/>
        <path d="M41 62c0-8 15-14 34-14s34 6 34 14" stroke="#a46d36" stroke-width="5" fill="none"/>
      </g>
      <g class="amarra">
        <path d="M58 64h34" stroke="#e9b949" stroke-width="6" stroke-linecap="round"/>
        <path d="M75 64c-10-14-24-10-18 0M75 64c10-14 24-10 18 0" stroke="#e9b949" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`;

  // ---------- estado ----------
  const nuevo = () => {
    const orden = [...Array(9).keys()];
    for (let i = orden.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
    // orden[k] < N: la caja k trae una pieza; >= N: trae una sorpresa (SORPRESAS[orden[k] - N])
    return { orden, abiertas: [], piezas: 0, fallos: 0, empezado: false, fase: "busca" };
  };
  let s;
  try { s = JSON.parse(localStorage.getItem(GUARDA)) || nuevo(); } catch { s = nuevo(); }
  const guarda = () => { try { localStorage.setItem(GUARDA, JSON.stringify(s)); } catch {} };

  let raiz, mesa;
  const quedan = () => Math.max(0, INTENTOS - s.fallos);
  const conAyuda = () => s.fallos >= INTENTOS;

  function pinta(html, clase = "") {
    mesa.className = "mesa " + clase;
    mesa.innerHTML = html;
    const foco = mesa.querySelector("[data-foco]");
    if (foco) foco.focus({ preventScroll: true });
  }

  // ---------- pantallas ----------
  function intro() {
    pinta(`
      ${ESCENA}
      <h2>¿Dónde quedó tu regalo?</h2>
      <p class="dice">El viejito pascuero lo dejó entre tantos regalos que ahora no lo encuentra.</p>
      <button class="empezar" data-foco type="button">Ayúdalo a buscar</button>`);
    mesa.querySelector(".empezar").onclick = () => { s.empezado = true; guarda(); busqueda(); };
  }

  function textoCaja(k) {
    const q = s.orden[k];
    if (q >= N) return SORPRESAS[q - N];
    const i = s.abiertas.filter(x => s.orden[x] < N).indexOf(k);
    const n = PIEZAS[i < 0 ? s.piezas : i].nombre;
    return "¡" + n[0].toUpperCase() + n.slice(1) + "!";
  }

  // Qué dibujo le toca a la caja k ya abierta.
  function dibujoCaja(k) {
    const i = s.abiertas.filter(x => s.orden[x] < N).indexOf(k);
    return dibujo(s.orden[k]) || PIEZAS[i].id;
  }

  function busqueda(aviso, tono = "") {
    const cajas = s.orden.map((q, k) => {
      const abierta = s.abiertas.includes(k);
      const premio = q < N;
      return `<button class="caja${abierta ? " abierta" : ""}${premio ? " premio" : ""}${conAyuda() && premio ? " ayuda" : ""}" type="button" data-k="${k}"
        aria-label="${abierta ? textoCaja(k) : "Regalo " + (k + 1) + ", sin abrir"}">${caja(COLORES[k])}<span class="que">${abierta ? window.Hallazgos.mini(dibujoCaja(k)) : ""}</span></button>`;
    }).join("");
    const vidas = Array.from({ length: INTENTOS }, (_, i) => corazon(i < s.fallos)).join("");
    pinta(`
      ${ESCENA}
      <h2>Ayuda al viejito pascuero a buscar tu regalo</h2>
      <div class="estado"><span>Intentos</span><span class="vidas" aria-label="Te quedan ${quedan()} intentos">${vidas}</span></div>
      <p class="aviso ${tono}" role="status" aria-live="polite">${aviso || "Abre los regalos para ir armando el tuyo. Tienes " + INTENTOS + " intentos: escoge con cuidado."}</p>
      <div class="monton">${cajas}</div>
      <div class="armado">
        <div class="bandeja">${regalo(Math.min(s.piezas, 4))}${s.piezas >= N ? misterio("chico") : ""}</div>
        ${guirnalda(s.piezas)}
      </div>`, "buscando");
    ocupado = false;
    ultimoCorazon();
    mesa.querySelectorAll(".caja").forEach(b => b.onclick = () => abre(+b.dataset.k, b));
  }

  function avisa(texto, tono) {
    const a = mesa.querySelector(".aviso");
    a.className = "aviso " + tono;
    a.textContent = texto;
    void a.offsetWidth; a.classList.add("salta");
  }

  // El viejito reacciona: "mira" (se asoma a la caja), "celebra" o "ups".
  let relojSanta;
  function santa(gesto, ms) {
    const v = mesa.querySelector(".busca");
    clearTimeout(relojSanta);
    v.classList.remove("mira", "celebra", "ups");
    void v.getBoundingClientRect();
    if (!gesto) return;
    v.classList.add(gesto);
    if (ms) relojSanta = setTimeout(() => v.classList.remove(gesto), ms);
  }

  // Cuando queda un solo intento, ese corazón late asustado.
  function ultimoCorazon() {
    mesa.querySelectorAll(".vidas svg").forEach((v, i) => v.classList.toggle("ultima", quedan() === 1 && i === INTENTOS - 1));
  }

  function rompeCorazon() {
    const vidas = [...mesa.querySelectorAll(".vidas svg")];
    vidas.forEach((v, i) => {
      if (i === s.fallos - 1) {
        v.classList.remove("ultima"); v.classList.add("gastada", "rompe");
        setTimeout(() => v.classList.remove("rompe"), 1600);
      } else if (i >= s.fallos) {
        v.classList.add("susto");
        setTimeout(() => { v.classList.remove("susto"); ultimoCorazon(); }, 1500);
      }
    });
    mesa.querySelector(".vidas").setAttribute("aria-label", `Te quedan ${quedan()} intentos`);
  }

  let ocupado = false;
  function abre(k, boton) {
    if (ocupado || s.abiertas.includes(k)) return;
    ocupado = true;
    const v = mesa.querySelector(".busca"), lado = k % 3 - 1;
    v.style.setProperty("--lado", lado * 18 + "px"); v.style.setProperty("--giro", lado * 10 + "deg");
    santa("mira");
    boton.classList.add("sacude");
    setTimeout(() => {
      boton.classList.remove("sacude");
      const premio = s.orden[k] < N;
      s.abiertas.push(k); // se guarda antes del show, por si cierra la página a la mitad
      if (premio) { s.piezas++; if (s.piezas === N) s.fase = "sorpresa"; } else s.fallos++;
      guarda();
      window.Hallazgos.escena({
        id: dibujoCaja(k), premio, caja: caja(COLORES[k]),
        destino: mesa.querySelector(".bandeja"),
        alTerminar: () => resultado(k, boton, premio)
      });
    }, 450);
  }

  function resultado(k, boton, premio) {
    // En pantallas chicas: subir para que se vean el viejito y los corazones.
    const arriba = mesa.querySelector(".busca");
    if (arriba.getBoundingClientRect().top < 0) arriba.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    boton.classList.add("abierta");
    boton.querySelector(".que").innerHTML = window.Hallazgos.mini(dibujoCaja(k));
    boton.setAttribute("aria-label", textoCaja(k));

    if (premio) {
      const i = s.piezas - 1;
      if (i < 4) mesa.querySelector(".armado .regalo").outerHTML = regalo(s.piezas, i);
      else mesa.querySelector(".bandeja").insertAdjacentHTML("beforeend", misterio("chico nueva"));
      mesa.querySelector(".guirnalda").outerHTML = guirnalda(s.piezas, i);
      santa("celebra", 1900);
      avisa(PIEZAS[i].aviso, "bien");
      if (s.piezas === N) setTimeout(sorpresa, 1900); else ocupado = false;
      return;
    }

    ocupado = false;
    rompeCorazon();
    santa("ups", 1750);
    const que = SORPRESAS[s.orden[k] - N];
    if (quedan() > 0) {
      avisa(`¡Ups! Era ${que}. Te ${quedan() === 1 ? "queda 1 intento" : "quedan " + quedan() + " intentos"}: escoge con cuidado.`, "mal");
    } else {
      avisa(`¡Era ${que}! Se acabaron los intentos… pero el viejito pascuero te da una ayudita: mira los que brillan.`, "mal");
      s.orden.forEach((q, kk) => { if (q < N) mesa.querySelector(`.caja[data-k="${kk}"]`).classList.add("ayuda"); });
    }
  }

  function chispas() {
    const cols = ["#e9b949", "#c8102e", "#f3ead2", "#2f6fb0", "#f4d58a"];
    return `<div class="chispas">${Array.from({ length: 28 }, (_, i) => {
      const ang = (i / 28) * Math.PI * 2, r = 120 + (i % 4) * 30;
      return `<i style="--x:${Math.cos(ang) * r}px;--y:${Math.sin(ang) * r}px;background:${cols[i % cols.length]};animation-delay:${(i % 5) * 40}ms"></i>`;
    }).join("")}</div>`;
  }

  function sorpresa() {
    const capa = document.createElement("div");
    capa.className = "sorpresa";
    capa.setAttribute("role", "dialog");
    capa.setAttribute("aria-modal", "true");
    capa.setAttribute("aria-labelledby", "sorpresa-t");
    capa.innerHTML = `
      <div class="hoja">
        ${chispas()}
        ${misterio("grande")}
        <h3 id="sorpresa-t">¡Aquí está tu regalo!</h3>
        <p>Lo encontraste: caja, papel, cinta, tu nombre… y lo de adentro.</p>
        <p class="no-mires">Pero oye… todavía no puedes verlo.</p>
        <button class="accion" type="button">¿Y ahora qué hacemos?</button>
      </div>`;
    document.body.appendChild(capa);
    const b = capa.querySelector("button");
    b.focus({ preventScroll: true });
    b.onclick = () => { capa.remove(); s.fase = "guardar"; guarda(); guardar(); };
  }

  function guardar() {
    pinta(`
      <h2>¡El viejito pascuero encontró tu regalo!</h2>
      <p class="dice">Ahora ayúdalo a guardarlo en su saco hasta Navidad.</p>
      <div class="guardar">
        <svg class="estrellas-fiesta" viewBox="0 0 340 250" aria-hidden="true">
          <path d="M40 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#e9b949"/>
          <path d="M300 50l2 5 5 .5-4 3.5 1 5-4-2.5-4 2.5 1-5-4-3.5 5-.5z" fill="#f4d58a" style="animation-delay:.4s"/>
          <path d="M180 18l2 5 5 .5-4 3.5 1 5-4-2.5-4 2.5 1-5-4-3.5 5-.5z" fill="#e9b949" style="animation-delay:.8s"/>
          <path d="M90 120l2 5 5 .5-4 3.5 1 5-4-2.5-4 2.5 1-5-4-3.5 5-.5z" fill="#f4d58a" style="animation-delay:1.1s"/>
        </svg>
        ${SANTA_FELIZ}
        ${SACO}
        <button class="arrastra" type="button" aria-label="Tu regalo. Arrástralo al saco o tócalo para guardarlo">${regalo(4)}</button>
        <span class="flecha">arrástralo al saco →</span>
      </div>
      <button class="accion" data-foco type="button">Guardar en el saco</button>`, "panel");
    activaArrastre();
  }

  function activaArrastre() {
    const zona = mesa.querySelector(".guardar");
    const g = zona.querySelector(".arrastra");
    const saco = zona.querySelector(".saco");
    let ini = null, movio = false;

    const dentroDelSaco = () => {
      const a = g.getBoundingClientRect(), b = saco.getBoundingClientRect();
      const cx = a.left + a.width / 2, cy = a.top + a.height / 2;
      return cx > b.left && cx < b.right && cy > b.top - 20 && cy < b.bottom;
    };

    g.addEventListener("pointerdown", e => {
      ini = { x: e.clientX, y: e.clientY }; movio = false;
      g.setPointerCapture(e.pointerId); g.classList.remove("vuelve");
    });
    g.addEventListener("pointermove", e => {
      if (!ini) return;
      const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) movio = true;
      g.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
      saco.classList.toggle("cerca", dentroDelSaco());
    });
    const suelta = () => {
      if (!ini) return;
      ini = null;
      saco.classList.remove("cerca");
      if (!movio) return;
      if (dentroDelSaco()) return listo();
      g.classList.add("vuelve"); g.style.transform = "";
    };
    g.addEventListener("pointerup", suelta);
    g.addEventListener("pointercancel", suelta);
    g.addEventListener("click", () => { if (!movio) listo(); });
    mesa.querySelector(".accion").onclick = listo;
  }

  function listo() {
    const zona = mesa.querySelector(".guardar");
    if (!zona || zona.classList.contains("guardado")) return;
    const g = zona.querySelector(".arrastra"), saco = zona.querySelector(".saco");
    const a = g.getBoundingClientRect(), b = saco.getBoundingClientRect();
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height * 0.35) - (a.top + a.height / 2);
    g.classList.add("adentro");
    g.style.transform = `translate(${dx}px, ${dy}px) scale(.3)`;
    setTimeout(() => {
      zona.classList.add("guardado");
      s.fase = "listo"; guarda();
      const boton = mesa.querySelector(".accion");
      mesa.querySelector(".dice").textContent = "¡Guardado! Tu regalo viaja en el saco del viejito pascuero hasta Navidad.";
      boton.textContent = "¡Listo!";
      boton.onclick = final;
      boton.focus({ preventScroll: true });
    }, 650);
  }

  function final() {
    s.fase = "listo"; guarda();
    pinta(`
      ${ESCENA.replace('class="busca"', 'class="busca" style="max-height:100px"')}
      <h2>Tu regalo ya está guardado</h2>
      <p class="dice">Te espera en el saco del viejito pascuero hasta Navidad. Y ojo: hay otro regalo escondido… muy pronto.</p>
      <p class="firma-final">Con amor, Mario</p>`, "panel");
  }

  window.Juego = {
    start() {
      raiz = document.getElementById("juego");
      mesa = raiz.querySelector(".mesa");
      raiz.setAttribute("aria-hidden", "false");
      document.body.classList.add("jugando");
      // Mientras esté bloqueado: el taller del viejito, todavía buscando el regalo.
      if (window.Bloqueo && window.Bloqueo.activo()) return window.Bloqueo.mostrar(mesa);
      if (!s.empezado) return intro();
      if (s.fase === "sorpresa") { busqueda("¡Ya tienes todas las piezas!", "bien"); return setTimeout(sorpresa, 600); }
      if (s.fase === "guardar") return guardar();
      if (s.fase === "listo") return final();
      busqueda("¡Volviste! Sigamos armando tu regalo.");
    },
    reiniciar() { s = nuevo(); guarda(); }
  };
})();
