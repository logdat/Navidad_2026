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
    { nombre: "los cojines", f: 1, c: 0, dibujo: `
      <path d="M14 62c0-14 6-20 18-20h20c12 0 16 6 16 20s-4 22-16 22H32c-12 0-18-8-18-22z" fill="#2f6fb0"/>
      <path d="M38 72c0-12 6-18 16-18h18c10 0 14 6 14 18s-4 18-14 18H54c-10 0-16-6-16-18z" fill="#e9b949"/>
      <path d="M48 64l24 20M72 64L48 84" stroke="#c48a14" stroke-width="2" opacity=".6"/>` },
    { nombre: "la camita de Mía", f: 1, c: 1, dibujo: `
      <ellipse cx="50" cy="74" rx="40" ry="16" fill="#c8102e"/>
      <ellipse cx="50" cy="70" rx="30" ry="10" fill="#f3ead2"/>
      <path d="M44 68a3 3 0 1 0 0 .1M52 66a3 3 0 1 0 0 .1M58 70a3 3 0 1 0 0 .1" stroke="#c8102e" stroke-width="3" stroke-linecap="round"/>
      <rect x="66" y="58" width="16" height="6" rx="3" fill="#e9b949" transform="rotate(-20 74 61)"/>` },
    { nombre: "el canasto", f: 1, c: 2, dibujo: `
      <path d="M18 54h64l-8 36H26z" fill="#b98a55"/>
      <path d="M22 62h56M24 72h52M27 82h46" stroke="#8f6538" stroke-width="3"/>
      <circle cx="38" cy="50" r="10" fill="#c8102e"/><circle cx="56" cy="48" r="11" fill="#2f6fb0"/><circle cx="68" cy="52" r="8" fill="#e9b949"/>
      <path d="M68 52c10 8 14 20 10 34" stroke="#e9b949" stroke-width="2" fill="none"/>` }
  ];

  // Mía: perrita negra de pelo largo y ondulado, flequillo sobre los ojos,
  // orejas largas y una cana grande en la oreja izquierda. Mira hacia la izquierda.
  const mia = (clase = "") => `
    <svg class="${clase}" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="56" cy="95" rx="36" ry="4" fill="#000" opacity=".22"/>
      <g class="cuerpo">
        <g class="cola">
          <path d="M83 62c6-4 9-11 8-19" stroke="#161616" stroke-width="6" stroke-linecap="round" fill="none"/>
          <path d="M91 43l3-4-1 6 4-2-3 5 3 1-5 2" fill="#161616"/>
          <path d="M86 58c3-4 5-9 5-14" stroke="#333" stroke-width="1.2" fill="none"/>
        </g>
        <!-- patas -->
        <path d="M40 70v16l2 2 2-2 2 2 2-2V70z" fill="#141414"/><path d="M50 70v17l2 2 2-2 2 2 2-2V70z" fill="#161616"/>
        <path d="M70 70v16l2 2 2-2 2 2 2-2V70z" fill="#141414"/><path d="M79 70v17l2 2 2-2 2 2 2-2V70z" fill="#161616"/>
        <!-- cuerpo peludo -->
        <path d="M35 58c1-9 12-14 25-13 13 1 23 5 27 13 2 6 1 11-2 14H38c-3-3-4-8-3-14z" fill="#161616"/>
        <path d="M37 70l2 7 3-5 3 7 3-6 3 7 3-6 3 7 3-6 3 7 3-6 3 7 3-6 3 6 3-7 2 5V67H37z" fill="#161616"/>
        <g stroke="#343434" stroke-width="1.3" fill="none" stroke-linecap="round">
          <path d="M46 51c3 3 3 7 0 10s-3 7 0 9"/><path d="M56 49c3 3 3 7 0 10s-3 7 0 10"/>
          <path d="M66 50c3 3 3 7 0 10s-3 7 0 10"/><path d="M76 53c3 3 3 7 0 10s-3 6 0 9"/>
        </g>
        <!-- collar -->
        <rect x="32" y="45" width="15" height="5" rx="2.5" fill="#c8102e" transform="rotate(-28 40 47)"/>
        <circle cx="38" cy="53" r="2.8" fill="#e9b949"/>
        <g class="cabeza">
          <!-- cabeza y hocico -->
          <path d="M17 31c0-10 7-16 16-16 9 0 15 7 15 15 0 7-3 11-6 14l-14 3c-6 0-11-6-11-16z" fill="#161616"/>
          <path d="M19 19l-1-6 5 4 2-7 3 6 4-6 2 7 5-4-1 7 5-1-4 5z" fill="#161616"/>
          <ellipse cx="15" cy="38" rx="11" ry="8.5" fill="#161616"/>
          <path class="lengua" d="M12 45c0 4 1.5 6 3 6s2.5-2 2.5-6z" fill="#f28ca0"/>
          <!-- barba desordenada -->
          <path d="M6 40c0 7 3 13 6 15l2-4 2 5 3-5 2 4 3-5 2 3c1-4 0-8-1-11z" fill="#161616"/>
          <g stroke="#333" stroke-width="1" fill="none" stroke-linecap="round">
            <path d="M10 43c0 4 1 7 2 9"/><path d="M16 44c0 4 0 6 1 9"/><path d="M21 42c1 3 1 6 0 8"/>
          </g>
          <!-- nariz -->
          <ellipse cx="7" cy="35.5" rx="4.2" ry="3.4" fill="#050505"/>
          <ellipse cx="6.2" cy="34.4" rx="1.4" ry=".8" fill="#9a8f80"/>
          <!-- ojo asomándose entre el flequillo -->
          <circle cx="24" cy="30" r="2.8" fill="#4a3020"/><circle cx="24" cy="30" r="1.6" fill="#000"/><circle cx="23.2" cy="29.2" r=".8" fill="#fff"/>
          <g stroke="#161616" stroke-width="2.4" fill="none" stroke-linecap="round">
            <path d="M18 20c-2 4-2 8 0 13"/><path d="M22 18c-1 4-1 7 0 10"/><path d="M28 18c1 4 1 8-1 13"/><path d="M31 19c1 5 1 9 0 13"/>
          </g>
          <g stroke="#3a3a3a" stroke-width="1" fill="none" stroke-linecap="round">
            <path d="M20 21c-1 3-1 6 0 9"/><path d="M29 20c1 3 1 6 0 9"/><path d="M35 19c2 3 3 6 2 9"/>
          </g>
          <!-- oreja izquierda, larga, ondulada y peluda, con su cana -->
          <path d="M31 21c9-5 17 1 18 10 1 7 3 13 2 20 0 4-1 7-2 9l-2-3-2 5-2-4-3 5-2-5-3 4-1-5-2 2c-3-10-5-25-1-38z" fill="#121212"/>
          <g fill="none" stroke-linecap="round">
            <path d="M37 24c3 5 1 9 3 14s0 10 2 15 0 7 0 9" stroke="#d8d4cd" stroke-width="2.6" opacity=".95"/>
            <path d="M40 24c3 5 2 9 4 14s0 9 2 14 0 6-1 8" stroke="#a9a49c" stroke-width="2" opacity=".9"/>
            <path d="M35 28c2 5 0 9 2 14s0 9 1 14" stroke="#c2bdb5" stroke-width="1.4" opacity=".85"/>
            <path d="M43 27c2 5 1 9 3 13s0 8 1 12" stroke="#ece9e4" stroke-width="1" opacity=".8"/>
            <path d="M33 30c1 6-1 12 1 18s0 7 1 10" stroke="#2c2c2c" stroke-width="1.2"/>
            <path d="M47 30c1 6 0 11 1 16s0 6 0 9" stroke="#2c2c2c" stroke-width="1.2"/>
          </g>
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
  const nuevo = () => ({ escondite: Math.floor(Math.random() * LUGARES.length), revisados: [], encontrado: false });
  let s;
  try { s = JSON.parse(localStorage.getItem(GUARDA)) || nuevo(); } catch { s = nuevo(); }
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
        <span class="nombre">${l.nombre[0].toUpperCase() + l.nombre.slice(1)}</span>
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
      y = b.bottom - sala.top - w * 0.95;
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
    perrita.classList.add("salta");
    const p = mesa.querySelector(".pista-mia");
    p.className = "pista-mia caliente salta";
    p.textContent = "¡Guau! ¡Guau! ¡Lo encontraron!";
    s.encontrado = true; guarda();
    setTimeout(final, 1600);
  }

  function final() {
    pinta(`
      <div class="hallazgo">
        ${regalito}
        ${mia("mia-grande")}
        <h2>¡Encontraron el regalo de Mía!</h2>
        <p class="dice">Estaba en ${LUGARES[s.escondite].nombre}. Mía se los dejó con mucho cariño… pero shh, se abre en Navidad.</p>
        <div class="huellas">${huella.repeat(5)}</div>
        <p class="firma-final">Con cariño, Mía</p>
        <button class="secundaria" data-foco type="button">Jugar otra vez</button>
      </div>`, "mia panel");
    mesa.querySelector(".secundaria").onclick = () => { s = nuevo(); guarda(); juego(); };
  }

  window.JuegoMia = {
    start() {
      const raiz = document.getElementById("juego");
      mesa = raiz.querySelector(".mesa");
      raiz.setAttribute("aria-hidden", "false");
      document.body.classList.add("jugando");
      guarda(); // fija el escondite desde el primer momento
      if (s.encontrado) return final();
      juego(s.revisados.length ? "¡Volvieron! Sigamos buscando con Mía." : "");
    }
  };
})();
