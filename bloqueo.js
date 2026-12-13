// Bloqueo del regalo de Amor hasta el lunes 21 de diciembre de 2026.
// Si entra antes, ve el taller del viejito pascuero: él escarba en la pila de regalos y conversa
// con dos duendes que no se acuerdan dónde quedó su regalo. Hay una cuenta regresiva y, cuando
// llega el día, aparece el botón para abrirlo.
// Para probar otro día: agregar ?fecha=2026-12-21 a la dirección.
(() => {
  const ABRE = new Date(2026, 11, 21, 0, 0, 0); // lunes 21 de diciembre, hora del aparato

  const ahora = () => {
    const m = location.search.match(/[?&]fecha=(\d{4})-(\d{2})-(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : new Date();
  };

  // Quién habla, en qué pose queda el viejito y qué dice.
  const QUIENES = {
    santa: { nombre: "Viejito pascuero", x: "38%" },
    d1: { nombre: "Duende Chispa", x: "12%" },
    d2: { nombre: "Duende Cascabel", x: "84%" }
  };
  const GUION = [
    { q: "santa", pose: "busca", t: "Mmm… ¿dónde quedó? Juraría que el regalo de Amor estaba aquí arribita." },
    { q: "santa", pose: "pregunta", t: "¡Duendes! ¿Alguien ha visto un regalo con cinta roja y una tarjeta que dice «Amor»?" },
    { q: "d1", pose: "escucha", t: "¿Uno así de este porte? Lo vi pasar en el trineo… creo." },
    { q: "santa", pose: "pregunta", t: "¿Crees? ¡Pero si es el regalo más importante de todo el taller!" },
    { q: "d2", pose: "escucha", t: "Yo lo guardé en una caja… dentro de otra caja… dentro de otra caja. Por seguridad." },
    { q: "santa", pose: "rie", t: "¡Jo, jo, jo! ¿Y se puede saber dónde dejaste la primera caja?" },
    { q: "d2", pose: "escucha", t: "Eeeh… Rodolfo se la llevó para jugar." },
    { q: "d1", pose: "escucha", t: "¡Yo lo vi! Ahora está escondido detrás de las galletas de Navidad." },
    { q: "santa", pose: "busca", t: "Ya, ya, tranquilos. Lo encontramos, lo envolvemos de nuevo y queda perfecto." },
    { q: "santa", pose: "habla", t: "Amor, ¿me ayudas? Vuelve el lunes 21 y lo buscamos juntos entre todos estos regalos." }
  ];

  const duende = (clase, x, y, gorro) => `
    <g class="duende ${clase}" transform="translate(${x} ${y})">
      <g class="sube"><g class="mueve">
        <path d="M-15 0l3-22h24l3 22z" fill="#1f6b48"/>
        <path d="M-13 -22h26l-4 6-4.5-4-4.5 5-4.5-5-4.5 4z" fill="#c8102e"/>
        <circle cx="0" cy="-9" r="1.8" fill="#e9b949"/><circle cx="0" cy="-3" r="1.8" fill="#e9b949"/>
        <path d="M-13 -36l-11-8 5 14z" fill="#f3c7a4"/><path d="M13 -36l11-8-5 14z" fill="#f3c7a4"/>
        <circle cx="0" cy="-34" r="13" fill="#f3c7a4"/>
        <circle cx="-8" cy="-29" r="2.6" fill="#f28ca0" opacity=".7"/><circle cx="8" cy="-29" r="2.6" fill="#f28ca0" opacity=".7"/>
        <ellipse cx="-5" cy="-36" rx="1.8" ry="2.4" fill="#2a1a0c"/><ellipse cx="5" cy="-36" rx="1.8" ry="2.4" fill="#2a1a0c"/>
        <path class="sonrisa" d="M-4 -28q4 4 8 0" stroke="#8f0b20" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <ellipse class="boca" cx="0" cy="-26.5" rx="3" ry="2.4" fill="#8f0b20"/>
        <path d="M-15 -43c5-18 15-34 37-37-12 10-14 22-7 37z" fill="${gorro}"/>
        <circle class="campanita" cx="22" cy="-80" r="4" fill="#e9b949"/>
        <rect x="-16" y="-47" width="32" height="8" rx="4" fill="#fbf6ec"/>
      </g></g>
    </g>`;

  const regaloVuela = (clase, x, y, w, h, color, cinta) => `
    <g class="vuela ${clase}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${color}"/><rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="${cinta}"/></g>`;

  const ESCENA = `
    <svg class="escena-taller p-busca" viewBox="0 0 320 222" aria-hidden="true">
      <g class="copos" fill="#f3ead2">
        <circle class="copo" cx="30" cy="-6" r="1.6"/><circle class="copo" cx="96" cy="-6" r="1.2"/>
        <circle class="copo" cx="170" cy="-6" r="1.8"/><circle class="copo" cx="236" cy="-6" r="1.3"/>
        <circle class="copo" cx="300" cy="-6" r="1.6"/>
      </g>
      <ellipse cx="166" cy="210" rx="150" ry="7" fill="#000" opacity=".25"/>

      <!-- duende Chispa, detrás de la caja de la izquierda -->
      ${duende("d1", 44, 166, "#1f6b48")}
      <rect x="14" y="162" width="60" height="46" rx="4" fill="#f3ead2"/>
      <rect x="40" y="162" width="8" height="46" fill="#c8102e"/>
      <path d="M44 162c-10-12-22-8-16 0M44 162c10-12 22-8 16 0" stroke="#c8102e" stroke-width="4" fill="none" stroke-linecap="round"/>

      <!-- regalos que salen volando de la pila mientras busca (van por detrás de él) -->
      ${regaloVuela("v1", 214, 128, 16, 14, "#2f6fb0", "#f3ead2")}
      ${regaloVuela("v2", 220, 132, 14, 12, "#e9b949", "#c8102e")}
      ${regaloVuela("v3", 210, 130, 13, 13, "#8a5cc2", "#e9b949")}

      <!-- viejito pascuero -->
      <ellipse cx="131" cy="200" rx="44" ry="4.5" fill="#000" opacity=".22"/>
      <g transform="translate(70 30) scale(.82)">
        <g class="santa-cuerpo">
          <rect x="42" y="170" width="24" height="30" rx="6" fill="#a50f26"/><rect x="84" y="170" width="24" height="30" rx="6" fill="#a50f26"/>
          <path d="M36 196h32v8H32c-4 0-4-8 4-8zM82 196h32c8 0 8 8 4 8H82z" fill="#1b1b1b"/>
          <path d="M30 120c0-30 20-48 45-48s45 18 45 48v44c0 10-8 14-18 14H48c-10 0-18-4-18-14z" fill="#c8102e"/>
          <rect x="69" y="76" width="12" height="102" rx="6" fill="#fbf6ec"/>
          <rect x="30" y="140" width="90" height="13" fill="#1b1b1b"/><rect x="66" y="138" width="18" height="17" rx="2" fill="none" stroke="#e9b949" stroke-width="3"/>
          <g class="mano-cadera">
            <path d="M36 98c-10 14-10 30 2 40" stroke="#b5142d" stroke-width="15" stroke-linecap="round" fill="none"/>
            <circle cx="40" cy="140" r="9" fill="#1b1b1b"/>
          </g>
          <g class="mano-rasca">
            <path d="M36 98c-16-6-22-26-14-44" stroke="#b5142d" stroke-width="15" stroke-linecap="round" fill="none"/>
            <circle cx="24" cy="52" r="9" fill="#1b1b1b"/>
          </g>
          <g class="cabeza">
            <circle cx="75" cy="52" r="24" fill="#f3c7a4"/>
            <path d="M49 54c0 30 12 46 26 46s26-16 26-46c-7 8-15 11-26 11s-19-3-26-11z" fill="#fbf6ec"/>
            <ellipse class="boca-s" cx="75" cy="71" rx="4.5" ry="3.4" fill="#5a1020"/>
            <path d="M60 64c5-5 11-5 15-1 4-4 10-4 15 1-5 4-11 4-15 1-4 3-10 3-15-1z" fill="#fbf6ec"/>
            <circle cx="75" cy="58" r="5" fill="#e79a86"/>
            <g class="ojos"><ellipse cx="66" cy="49" rx="2.6" ry="3.2" fill="#2a1a0c"/><ellipse cx="84" cy="49" rx="2.6" ry="3.2" fill="#2a1a0c"/></g>
            <path class="ojos-rie" d="M63 50q3-4 6 0M81 50q3-4 6 0" stroke="#2a1a0c" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <path class="cejas" d="M61 42q5-4 10-1M79 41q5-3 10 1" stroke="#fbf6ec" stroke-width="3.4" stroke-linecap="round" fill="none"/>
            <path d="M51 38c4-24 20-34 36-32 12 2 22 12 28 28l-9 2c-4-10-9-15-14-17 0 8-2 13-6 19z" fill="#c8102e"/>
            <rect x="48" y="32" width="56" height="13" rx="6.5" fill="#fbf6ec"/>
            <circle class="pompon" cx="115" cy="36" r="7" fill="#fbf6ec"/>
          </g>
          <g class="brazo-d">
            <path d="M114 98c18 6 30 18 38 34" stroke="#b5142d" stroke-width="15" stroke-linecap="round" fill="none"/>
            <circle cx="153" cy="134" r="9" fill="#1b1b1b"/>
          </g>
        </g>
      </g>

      <!-- duende Cascabel, detrás del regalo de arriba de la pila -->
      ${duende("d2", 262, 122, "#c8102e")}

      <!-- la pila de regalos -->
      <rect x="198" y="150" width="62" height="58" rx="4" fill="#c8102e"/><rect x="225" y="150" width="8" height="58" fill="#e9b949"/>
      <rect x="252" y="162" width="58" height="46" rx="4" fill="#2f6fb0"/><rect x="277" y="162" width="8" height="46" fill="#f3ead2"/>
      <rect x="236" y="118" width="54" height="40" rx="4" fill="#e9b949"/><rect x="259" y="118" width="8" height="40" fill="#c8102e"/>
      <path d="M263 118c-10-12-22-8-16 0M263 118c10-12 22-8 16 0" stroke="#c8102e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="282" y="138" width="30" height="26" rx="3" fill="#8a5cc2"/><rect x="295" y="138" width="5" height="26" fill="#e9b949"/>
      <rect x="204" y="134" width="34" height="18" rx="3" fill="#f3ead2"/><rect x="218" y="134" width="6" height="18" fill="#0f4d3a"/>
    </svg>`;

  const dias = n => n === 1 ? "1 día" : n + " días";
  const horas = n => n === 1 ? "1 hora" : n + " horas";
  const minutos = n => n === 1 ? "1 minuto" : n + " minutos";

  function mostrar(mesa, alAbrir) {
    mesa.className = "mesa bloqueo";
    mesa.innerHTML = `
      <h2>Tu regalo todavía no está listo</h2>
      <p class="dice">El viejito pascuero y sus duendes lo están buscando por todo el taller.</p>
      <div class="taller">
        ${ESCENA}
        <button class="globo" type="button" aria-label="Siguiente">
          <b class="quien"></b>
          <span class="linea" role="status" aria-live="polite"></span>
          <span class="seguir" aria-hidden="true">toca para seguir ›</span>
        </button>
      </div>
      <p class="abre">El <b>lunes 21 de diciembre</b> podrás ayudarlo a buscarlo</p>
      <p class="falta"></p>`;

    const escena = mesa.querySelector(".escena-taller");
    const globo = mesa.querySelector(".globo");
    const quien = globo.querySelector(".quien"), linea = globo.querySelector(".linea");
    const falta = mesa.querySelector(".falta");
    const d1 = escena.querySelector(".d1"), d2 = escena.querySelector(".d2");
    let i = -1, reloj = null, cuenta = null;

    const vivo = () => mesa.contains(escena);

    function di(n) {
      i = n % GUION.length;
      const g = GUION[i], q = QUIENES[g.q];
      escena.setAttribute("class", `escena-taller p-${g.pose}${g.q === "santa" ? " habla-santa" : ""}`);
      for (const [el, id] of [[d1, "d1"], [d2, "d2"]]) {
        el.classList.toggle("habla", g.q === id);
        el.classList.toggle("asoma", g.q === id);
      }
      globo.style.setProperty("--x", q.x);
      globo.classList.remove("cambia"); void globo.offsetWidth; globo.classList.add("cambia");
      quien.textContent = q.nombre;
      linea.textContent = g.t;
      programa();
    }

    function programa() {
      clearTimeout(reloj);
      if (document.hidden) return;
      const espera = Math.max(3400, GUION[i].t.length * 62);
      reloj = setTimeout(() => { if (vivo()) di(i + 1); }, espera);
    }

    globo.onclick = () => di(i + 1);

    function actualiza() {
      if (!vivo()) return clearInterval(cuenta);
      const ms = ABRE - ahora();
      if (ms <= 0) {
        clearInterval(cuenta); clearTimeout(reloj);
        mesa.querySelector(".abre").innerHTML = "¡Ya es <b>21 de diciembre</b>! El viejito te necesita";
        falta.innerHTML = `<button class="empezar" type="button">Ayudarlo a buscar</button>`;
        falta.querySelector(".empezar").onclick = alAbrir;
        return;
      }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
      falta.textContent = d > 0 ? `Faltan ${dias(d)} y ${horas(h)}` : `Faltan ${horas(h)} y ${minutos(m)}`;
    }

    const alCambiarVisibilidad = () => {
      if (!vivo()) return document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      escena.classList.toggle("pausa", document.hidden);
      if (document.hidden) clearTimeout(reloj); else programa();
    };
    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    di(0);
    actualiza();
    cuenta = setInterval(actualiza, 20000);
  }

  window.Bloqueo = { activo: () => ahora() < ABRE, mostrar };
})();
