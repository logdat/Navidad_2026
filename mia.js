// Juego de la Familia: «Ayuda a Mía a encontrar el regalo que les dejó».
// Mía (poodle negra) escondió un regalo en la sala. Al tocar un lugar, Mía corre a olfatear
// y da una pista: caliente, tibio o frío. Se arranca desde index.html con window.JuegoMia.start().
(() => {
  const GUARDA = "juego-mia";

  // Lugares de la sala: fila 0 = pared, fila 1 = piso.
  const LUGARES = [
    { nombre: "el árbol", f: 0, c: 0, dibujo: `
      <path d="M50 8l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#e9b949"/>
      <path d="M50 24L26 54h14L20 78h60L60 54h14z" fill="#1f6b48"/>
      <circle cx="40" cy="50" r="3.5" fill="#c8102e"/><circle cx="60" cy="62" r="3.5" fill="#e9b949"/><circle cx="44" cy="70" r="3.5" fill="#2f6fb0"/>
      <rect x="44" y="78" width="12" height="12" fill="#7a4a24"/>` },
    { nombre: "la chimenea", f: 0, c: 1, dibujo: `
      <rect x="14" y="30" width="72" height="62" rx="3" fill="#b5523b"/>
      <path d="M14 42h72M14 56h72M14 70h72M32 30v12M62 42v14M38 56v14M70 70v22" stroke="#8a3b29" stroke-width="2"/>
      <rect x="8" y="24" width="84" height="10" rx="2" fill="#f3ead2"/>
      <path d="M30 92V66c0-12 9-20 20-20s20 8 20 20v26z" fill="#2a1a0c"/>
      <path d="M42 92c0-8 4-12 8-18 4 6 8 10 8 18z" fill="#e9b949"/><path d="M46 92c0-5 2-8 4-11 2 3 4 6 4 11z" fill="#c8102e"/>
      <path d="M20 34v14h8l3 5-3 3-8-2z" fill="#c8102e"/><path d="M72 34v14h8l3 5-3 3-8-2z" fill="#2f6fb0"/>` },
    { nombre: "el sillón", f: 0, c: 2, dibujo: `
      <rect x="10" y="44" width="80" height="34" rx="10" fill="#8f0b20"/>
      <rect x="18" y="30" width="64" height="26" rx="10" fill="#a50f26"/>
      <rect x="4" y="48" width="16" height="32" rx="8" fill="#a50f26"/><rect x="80" y="48" width="16" height="32" rx="8" fill="#a50f26"/>
      <rect x="22" y="56" width="56" height="12" rx="5" fill="#c8102e"/>
      <rect x="14" y="78" width="6" height="10" fill="#4a2c14"/><rect x="80" y="78" width="6" height="10" fill="#4a2c14"/>` },
    { nombre: "la cama de Sari", etiqueta: "Cama Sari", f: 1, c: 0, dibujo: `
      <rect x="6" y="34" width="11" height="50" rx="3" fill="#7a4a24"/>
      <rect x="9" y="38" width="5" height="40" rx="2" fill="#94602f"/>
      <rect x="12" y="56" width="82" height="20" rx="5" fill="#f3ead2"/>
      <rect x="18" y="48" width="22" height="11" rx="5.5" fill="#fff"/>
      <path d="M38 54h52a4 4 0 0 1 4 4v18H38z" fill="#c8102e"/>
      <path d="M51 54v22M65 54v22M79 54v22" stroke="#8f0b20" stroke-width="2"/>
      <rect x="6" y="74" width="88" height="8" rx="2" fill="#7a4a24"/>
      <rect x="9" y="82" width="5" height="8" fill="#4a2c14"/><rect x="86" y="82" width="5" height="8" fill="#4a2c14"/>` },
    { nombre: "la camita de Mía", f: 1, c: 1, dibujo: `
      <rect x="14" y="56" width="72" height="32" rx="8" fill="#7cc4ea"/>
      <rect x="22" y="61" width="56" height="21" rx="5" fill="#c4e8fb"/>
      <path d="M44 70a3 3 0 1 0 0 .1M52 68a3 3 0 1 0 0 .1M58 72a3 3 0 1 0 0 .1" stroke="#4a9cc8" stroke-width="3" stroke-linecap="round"/>
      <rect x="64" y="54" width="16" height="6" rx="3" fill="#e9b949" transform="rotate(-20 72 57)"/>` },
    { nombre: "el escritorio de Tatito", etiqueta: "Escritorio Tatito", f: 1, c: 2, dibujo: `
      <rect x="6" y="50" width="88" height="7" rx="2" fill="#8a5a30"/>
      <rect x="10" y="57" width="6" height="33" fill="#6b4423"/><rect x="84" y="57" width="6" height="33" fill="#6b4423"/>
      <rect x="58" y="57" width="26" height="20" fill="#7a4e28"/><rect x="62" y="64" width="18" height="2.5" rx="1" fill="#e9b949"/>
      <path d="M22 49l4-20h28l-4 20z" fill="#3a3a3a"/><path d="M25.5 46l3.2-14h22.6l-3.2 14z" fill="#9fd0f0"/>
      <rect x="18" y="48" width="38" height="2.5" rx="1" fill="#555"/>
      <rect x="64" y="41" width="8" height="9" rx="1.5" fill="#c8102e"/><path d="M72 43c3 0 3 5 0 5" stroke="#c8102e" stroke-width="1.5" fill="none"/>
      <path d="M86 50V30l-7-5" stroke="#2a1a0c" stroke-width="2" fill="none"/><path d="M70 24l11-5 2 9z" fill="#e9b949"/>` }
  ];

  // Cabeza y collar de Mía, compartidos por sus dos poses.
  const CABEZA = `
        <g class="cabeza">
          <!-- cabeza peludita -->
          <g fill="#1c1c1c">
            <circle cx="38" cy="42" r="19"/>
            <circle cx="25" cy="29" r="8"/><circle cx="33" cy="23" r="9"/><circle cx="43" cy="23" r="9"/><circle cx="51" cy="29" r="8"/>
          </g>
          <g stroke="#3d3d3d" stroke-width="1.3" fill="none" stroke-linecap="round">
            <path d="M30 22c2-2 5-2 6 0"/><path d="M41 21c2-2 5-2 6 1"/><path d="M24 28c1-2 3-3 5-2"/>
          </g>
          <!-- orejas largas y onduladas -->
          <g fill="#151515">
            <ellipse cx="19" cy="48" rx="8" ry="15"/><circle cx="15" cy="60" r="4.5"/><circle cx="21" cy="62" r="4.5"/>
            <ellipse cx="57" cy="48" rx="8" ry="15"/><circle cx="55" cy="62" r="4.5"/><circle cx="61" cy="60" r="4.5"/>
          </g>
          <!-- el mechón de cana -->
          <path d="M56 40c3 2 2 5 3 8s2 5 1 8c0 2 1 3 2 4-2 0-4-2-4-4s-2-5-2-8-2-5 0-8z" fill="#b8b2a8"/>
          <path d="M57 42c1.5 2 1 4.5 2 7s1.5 4.5.5 7" stroke="#e6e2dc" stroke-width="1" fill="none" stroke-linecap="round"/>
          <!-- carita -->
          <ellipse cx="25" cy="48" rx="3.6" ry="2.2" fill="#f28ca0" opacity=".35"/>
          <ellipse cx="51" cy="48" rx="3.6" ry="2.2" fill="#f28ca0" opacity=".35"/>
          <ellipse cx="38" cy="50" rx="10" ry="7.5" fill="#262626"/>
          <g>
            <circle cx="30" cy="39" r="3.8" fill="#4a2e1a"/><circle cx="30" cy="39.3" r="2.4" fill="#000"/>
            <circle cx="28.8" cy="37.8" r="1.3" fill="#fff"/><circle cx="31.2" cy="40.6" r=".6" fill="#fff"/>
            <circle cx="46" cy="39" r="3.8" fill="#4a2e1a"/><circle cx="46" cy="39.3" r="2.4" fill="#000"/>
            <circle cx="44.8" cy="37.8" r="1.3" fill="#fff"/><circle cx="47.2" cy="40.6" r=".6" fill="#fff"/>
          </g>
          <g stroke="#1c1c1c" stroke-width="2.2" fill="none" stroke-linecap="round">
            <path d="M26 33c2-2 6-2 8 0"/><path d="M42 33c2-2 6-2 8 0"/>
          </g>
          <ellipse cx="38" cy="46" rx="4.2" ry="3.1" fill="#050505"/>
          <ellipse cx="36.8" cy="45" rx="1.4" ry=".8" fill="#8a8a8a"/>
          <!-- sonrisa con lengüita -->
          <path d="M33 50.5q5 7.5 10 0z" fill="#5a1020"/>
          <path class="lengua" d="M35.6 52.6q2.4 6 4.8 0z" fill="#f28ca0"/>
          <path d="M31.5 50q2 2 6.5 1.2 4.5.8 6.5-1.2" stroke="#050505" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>
`;
  const COLLAR = `
        <!-- collar con cascabel -->
        <path d="M27 58q11 6 22 0" stroke="#c8102e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="38" cy="63" r="3" fill="#e9b949"/><path d="M36.5 63.5h3" stroke="#a87a1a" stroke-width=".8"/>
`;

  // Mía: perrita negra peludita y feliz, estilo tierno (cabeza grande), orejas largas
  // y un mechón de cana en la oreja izquierda (a la derecha de quien la mira).
  const mia = (clase = "") => `
    <svg class="${clase}" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="58" cy="95" rx="34" ry="4" fill="#000" opacity=".2"/>
      <g class="cuerpo">
        <g class="cola">
          <path d="M80 68c5-3 7-8 7-13" stroke="#1c1c1c" stroke-width="5" stroke-linecap="round" fill="none"/>
          <circle cx="88" cy="53" r="5.5" fill="#1c1c1c"/><circle cx="91" cy="48" r="4.5" fill="#1c1c1c"/><circle cx="86" cy="46" r="3.5" fill="#1c1c1c"/>
        </g>
        <!-- patitas -->
        <rect x="46" y="76" width="9" height="16" rx="4.5" fill="#181818"/><rect x="57" y="78" width="9" height="15" rx="4.5" fill="#1c1c1c"/>
        <rect x="70" y="78" width="9" height="15" rx="4.5" fill="#181818"/><rect x="79" y="76" width="9" height="16" rx="4.5" fill="#1c1c1c"/>
        <!-- cuerpo de nube -->
        <g fill="#1c1c1c"><circle cx="56" cy="70" r="13"/><circle cx="68" cy="67" r="13"/><circle cx="79" cy="71" r="10"/><circle cx="62" cy="78" r="11"/><circle cx="75" cy="79" r="9"/></g>
        <g stroke="#3a3a3a" stroke-width="1.3" fill="none" stroke-linecap="round">
          <path d="M62 62c3 2 3 5 0 7"/><path d="M72 63c3 2 3 5 0 7"/><path d="M67 73c3 2 3 5 0 7"/><path d="M78 70c2 2 2 4 0 6"/>
        </g>
        ${CABEZA}${COLLAR}
      </g>
    </svg>`;

  // Mía parada en dos patas, moviendo las manitos de arriba a abajo: "¡por favor!"
  const miaPide = (clase = "") => `
    <svg class="${clase} pide" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="50" cy="95" rx="24" ry="3.5" fill="#000" opacity=".2"/>
      <g class="levanta">
        <g class="cola">
          <path d="M60 86c8 0 13-4 14-11" stroke="#1c1c1c" stroke-width="5" stroke-linecap="round" fill="none"/>
          <circle cx="75" cy="72" r="5" fill="#1c1c1c"/><circle cx="78" cy="67" r="4" fill="#1c1c1c"/>
        </g>
        <ellipse cx="39" cy="90" rx="9" ry="4.5" fill="#181818"/><ellipse cx="61" cy="90" rx="9" ry="4.5" fill="#181818"/>
        <g fill="#1c1c1c"><circle cx="50" cy="78" r="14"/><circle cx="50" cy="62" r="13"/><circle cx="41" cy="84" r="7"/><circle cx="59" cy="84" r="7"/></g>
        <g stroke="#3a3a3a" stroke-width="1.3" fill="none" stroke-linecap="round">
          <path d="M46 72c3 2 3 5 0 7"/><path d="M56 76c3 2 3 5 0 7"/>
        </g>
        <g transform="translate(12 -14)">${CABEZA}${COLLAR}</g>
        <g class="manos">
          <rect x="36" y="49" width="11" height="18" rx="5.5" fill="#202020" stroke="#4a4a4a" stroke-width="1.3" transform="rotate(-18 42 58)"/>
          <rect x="53" y="49" width="11" height="18" rx="5.5" fill="#202020" stroke="#4a4a4a" stroke-width="1.3" transform="rotate(18 58 58)"/>
          <ellipse cx="39.5" cy="51.5" rx="2.6" ry="2" fill="#f28ca0"/><ellipse cx="60.5" cy="51.5" rx="2.6" ry="2" fill="#f28ca0"/>
          <path d="M37.5 48.6v-1.4M39.5 48.2v-1.6M41.5 48.6v-1.4M58.5 48.6v-1.4M60.5 48.2v-1.6M62.5 48.6v-1.4" stroke="#4a4a4a" stroke-width="1.2" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`;

  // Mía acostada como en la foto: de frente, con las dos patitas estiradas hacia adelante.
  const miaAcostada = (clase = "") => `
    <svg class="${clase} acostada" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="50" cy="93" rx="42" ry="4" fill="#000" opacity=".2"/>
      <g class="acuesta">
        <g class="respira">
          <g class="cola"><circle cx="88" cy="74" r="5" fill="#1c1c1c"/><circle cx="92" cy="69" r="4" fill="#1c1c1c"/></g>
          <g fill="#1c1c1c"><circle cx="18" cy="80" r="10"/><circle cx="31" cy="72" r="15"/><circle cx="50" cy="68" r="17"/><circle cx="69" cy="72" r="15"/><circle cx="82" cy="80" r="10"/><rect x="14" y="76" width="72" height="14" rx="7"/></g>
          <g stroke="#3a3a3a" stroke-width="1.3" fill="none" stroke-linecap="round">
            <path d="M22 74c3 2 3 5 0 7"/><path d="M76 74c3 2 3 5 0 7"/><path d="M84 79c2 2 2 4 0 6"/>
          </g>
        </g>
        <g transform="translate(12 8)">${CABEZA}${COLLAR}</g>
        <!-- patitas estiradas hacia adelante -->
        <g>
          <rect x="29" y="74" width="15" height="18" rx="7.5" fill="#202020" stroke="#3a3a3a" stroke-width="1.2"/>
          <rect x="56" y="74" width="15" height="18" rx="7.5" fill="#202020" stroke="#3a3a3a" stroke-width="1.2"/>
          <path d="M33 89v-3M36.5 90v-3.5M40 89v-3M60 89v-3M63.5 90v-3.5M67 89v-3" stroke="#4a4a4a" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M31 80c2-2 4-2 6 0M58 80c2-2 4-2 6 0" stroke="#3a3a3a" stroke-width="1.1" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`;

  const huella = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#e9b949"><ellipse cx="12" cy="16" rx="5" ry="4.2"/><circle cx="6" cy="10" r="2.2"/><circle cx="10" cy="6.5" r="2.2"/><circle cx="14" cy="6.5" r="2.2"/><circle cx="18" cy="10" r="2.2"/></g></svg>`;

  const regalito = `
    <svg class="regalito" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="50" cy="95" rx="32" ry="3.5" fill="#000" opacity=".25"/>
      <rect x="18" y="42" width="64" height="50" rx="4" fill="#f3ead2"/>
      <rect x="14" y="32" width="72" height="14" rx="4" fill="#efe1bd"/>
      <rect x="45" y="32" width="10" height="60" fill="#c8102e"/>
      <path d="M50 32c-14-18-30-14-25-3 3 7 15 5 25 3zM50 32c14-18 30-14 25-3-3 7-15 5-25 3z" fill="#c8102e"/>
      <g fill="#1b1b1b" opacity=".85"><ellipse cx="30" cy="72" rx="5" ry="4"/><circle cx="25" cy="66" r="2"/><circle cx="29" cy="63" r="2"/><circle cx="33" cy="63" r="2"/><circle cx="36" cy="66" r="2"/>
      <ellipse cx="70" cy="62" rx="5" ry="4"/><circle cx="65" cy="56" r="2"/><circle cx="69" cy="53" r="2"/><circle cx="73" cy="53" r="2"/><circle cx="76" cy="56" r="2"/></g>
      <g transform="rotate(12 76 80)"><path d="M64 72h24v14H64l-5-7z" fill="#e9b949"/><text x="76" y="82.5" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="9" fill="#2a1a0c">De: Mía</text></g>
    </svg>`;

  // ---------- estado ----------
  const ESCONDITE = 3; // el regalo siempre está en la cama de Sari
  const nuevo = () => ({ escondite: ESCONDITE, revisados: [], encontrado: false });
  let s;
  try { s = JSON.parse(localStorage.getItem(GUARDA)) || nuevo(); } catch { s = nuevo(); }
  if (s.escondite !== ESCONDITE) s = nuevo(); // partidas antiguas con otro escondite
  const guarda = () => { try { localStorage.setItem(GUARDA, JSON.stringify(s)); } catch {} };

  let mesa, ocupado = false;

  function pinta(html, clase) {
    mesa.className = "mesa " + clase;
    mesa.innerHTML = html;
    const foco = mesa.querySelector("[data-foco]");
    if (foco) foco.focus({ preventScroll: true });
  }

  function juego(pista, tono = "") {
    const lugares = LUGARES.map((l, i) => `
      <button class="lugar${l.f ? " piso" : ""}${s.revisados.includes(i) ? " revisado" : ""}" type="button" data-i="${i}" aria-label="Buscar en ${l.nombre}">
        <svg viewBox="0 0 100 100" aria-hidden="true">${l.dibujo}</svg>
        <span class="nombre">${l.etiqueta || l.nombre[0].toUpperCase() + l.nombre.slice(1)}</span>
      </button>`).join("");
    pinta(`
      <h2>Ayuda a Mía a encontrar el regalo</h2>
      <p class="dice">Mía les escondió un regalito en la sala… y se le olvidó dónde. Toca un lugar y ella va a olfatear.</p>
      <div class="sala">
        <div class="escondites">${lugares}</div>
        ${mia("mia-perrita")}
      </div>
      <p class="pista-mia ${tono}" role="status" aria-live="polite">${pista || "¿Por dónde empezamos?"}</p>`, "mia");
    const perrita = mesa.querySelector(".mia-perrita");
    requestAnimationFrame(() => mueve(perrita, null));
    mesa.querySelectorAll(".lugar").forEach(b => b.onclick = () => busca(+b.dataset.i, b));
  }

  // Lleva a Mía delante de un lugar (o al centro del piso si no hay lugar).
  function mueve(perrita, boton) {
    const sala = mesa.querySelector(".sala").getBoundingClientRect();
    const w = perrita.getBoundingClientRect().width;
    let x, y;
    if (boton) {
      const b = boton.getBoundingClientRect();
      x = b.left - sala.left + b.width / 2 - w / 2;
      // en el piso se sube encima del mueble para no tapar el letrero
      y = boton.classList.contains("piso") ? b.top - sala.top - w * 0.2 : b.bottom - sala.top - w * 0.95;
    } else {
      x = sala.width * 0.36 - w / 2;
      y = sala.height * 0.62 - w * 0.78;
    }
    perrita.style.transform = `translate(${x}px, ${y}px)`;
  }

  function busca(i, boton) {
    if (ocupado) return;
    ocupado = true;
    const perrita = mesa.querySelector(".mia-perrita");
    mueve(perrita, boton);
    setTimeout(() => {
      perrita.classList.add("olfatea");
      setTimeout(() => {
        perrita.classList.remove("olfatea");
        ocupado = false;
        if (i === s.escondite) return encontrado(boton, perrita);
        if (!s.revisados.includes(i)) s.revisados.push(i);
        guarda();
        boton.classList.add("revisado");
        const a = LUGARES[i], b = LUGARES[s.escondite];
        const d = Math.abs(a.f - b.f) + Math.abs(a.c - b.c);
        const [texto, tono] = d <= 1
          ? ["¡Caliente, caliente! Mía mueve la cola como loca: está muy cerca.", "caliente"]
          : d === 2 ? ["Tibio… Mía olfatea con ganas, pero no es aquí.", "tibio"]
          : ["Frío, frío. Mía se rasca la oreja: está lejos de aquí.", "frio"];
        const p = mesa.querySelector(".pista-mia");
        p.className = "pista-mia " + tono;
        p.textContent = `En ${a.nombre} no está. ${texto}`;
        void p.offsetWidth; p.classList.add("salta");
      }, 1450);
    }, 800);
  }

  function encontrado(boton, perrita) {
    boton.classList.add("aqui");
    const tmp = document.createElement("div");
    tmp.innerHTML = miaPide("mia-perrita").trim();
    const parada = tmp.firstElementChild;
    parada.style.transform = perrita.style.transform;
    perrita.replaceWith(parada);
    const p = mesa.querySelector(".pista-mia");
    p.className = "pista-mia caliente salta";
    p.textContent = "¡Guau! ¡Guau! ¡Lo encontraron! Mía se para y les pide: ¡por favor, ábranlo en Navidad!";
    s.encontrado = true; guarda();
    // Mía se queda en la cama de Sari pidiendo "por favor" y aparece el aviso de esperar
    setTimeout(espera, 2600);
  }

  // Aviso: esperar al resto de la familia. "Continuar" se habilita al escribir la palabra Listo.
  const PALABRA = "listo";
  const limpia = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  function espera() {
    if (!mesa.querySelector(".sala") || document.querySelector(".espera")) return;
    const caja = document.createElement("div");
    caja.className = "sorpresa espera";
    caja.setAttribute("role", "dialog");
    caja.setAttribute("aria-modal", "true");
    caja.setAttribute("aria-labelledby", "titulo-espera");
    caja.innerHTML = `
      <div class="hoja">
        ${miaPide("mia-chica")}
        <h3 id="titulo-espera">¡Lo encontraste!</h3>
        <p>Ahora espera al resto de la familia. Mía se queda cuidando el regalo en la cama de Sari.</p>
        <p class="cuando">Cuando estén todos juntos, escriban <b>Listo</b> para continuar.</p>
        <label class="clave-listo">
          <span class="sr">Palabra para continuar</span>
          <input type="text" placeholder="Escriban aquí…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
        </label>
        <button class="accion" type="button" disabled>Continuar</button>
      </div>`;
    document.body.appendChild(caja); // fuera de la tarjeta para quedar centrado en pantalla
    const campo = caja.querySelector("input"), boton = caja.querySelector(".accion");
    const revisa = () => {
      const ok = limpia(campo.value) === PALABRA;
      boton.disabled = !ok;
      campo.classList.toggle("ok", ok);
    };
    campo.addEventListener("input", revisa);
    campo.addEventListener("keydown", e => { if (e.key === "Enter" && !boton.disabled) boton.click(); });
    boton.onclick = () => { s.listo = true; guarda(); caja.remove(); final(); };
    setTimeout(() => campo.focus({ preventScroll: true }), 650);
  }

  function final() {
    pinta(`
      <div class="hallazgo">
        ${regalito}
        <div class="mia-final">${miaPide("mia-grande")}</div>
        <h2>Familia, ya pueden abrirlo</h2>
        <p class="dice">Les dejé este regalito para que sepan que sigo con ustedes.</p>
        <p class="dice">Sigo en la cama de la Sari, a los pies del escritorio del Tatito y en cada rincón donde fuimos felices. Gracias por quererme tanto.</p>
        <div class="huellas">${huella.repeat(5)}</div>
        <p class="firma-final">Siempre con ustedes, Mía</p>
        <button class="secundaria los-amo" data-foco type="button">Los amo ♥</button>
      </div>`, "mia panel");
    // después de pedir "por favor", Mía se acuesta como en la foto
    const caja = mesa.querySelector(".mia-final");
    setTimeout(() => { if (caja.isConnected) caja.innerHTML = miaAcostada("mia-grande"); }, 2400);
    const hallazgo = mesa.querySelector(".hallazgo");
    mesa.querySelector(".los-amo").onclick = () => {
      for (let k = 0; k < 12; k++) {
        const c = document.createElement("span");
        c.className = "corazon-sube"; c.textContent = "♥"; c.setAttribute("aria-hidden", "true");
        c.style.left = (8 + Math.random() * 84) + "%";
        c.style.animationDelay = (Math.random() * .5) + "s";
        c.style.fontSize = (1 + Math.random() * 1.2) + "rem";
        hallazgo.appendChild(c);
        setTimeout(() => c.remove(), 2400);
      }
    };
  }

  window.JuegoMia = {
    start() {
      const raiz = document.getElementById("juego");
      mesa = raiz.querySelector(".mesa");
      raiz.setAttribute("aria-hidden", "false");
      document.body.classList.add("jugando");
      guarda(); // fija el escondite desde el primer momento
      if (s.encontrado && s.listo) return final();
      juego(s.revisados.length ? "¡Volvieron! Sigamos buscando con Mía." : "");
      if (s.encontrado) {
        // ya lo habían encontrado pero faltaba que llegaran todos: Mía vuelve a la cama de Sari
        requestAnimationFrame(() => {
          const boton = mesa.querySelector(`.lugar[data-i="${s.escondite}"]`);
          const perrita = mesa.querySelector(".mia-perrita");
          mueve(perrita, boton);
          setTimeout(() => encontrado(boton, perrita), 800);
        });
      }
    }
  };
})();
