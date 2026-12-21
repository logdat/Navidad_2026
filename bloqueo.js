// El taller del viejito pascuero: primera parte de la historia de Amor.
// Con la historia abierta: ella presiona la pantalla para ayudar a buscar, conversan una sola vuelta,
// se desbloquea el tiempo (el reloj congelado) y pasa al juego de los regalos.
// Mientras ABIERTO sea false, ella solo ve la conversación, que se repite. Para abrirlo: ABIERTO = true.
// Mario puede entrar antes con ?clave=…; aquí solo está la huella de esa clave, no la clave.
(() => {
  const ABIERTO = false;
  const CLAVE = "2781879d1b6485a97688b58370d951872434c0c74016055d5484db1b514b2e57";

  const esMario = () => {
    const m = location.search.match(/[?&]clave=([a-z0-9]+)/);
    try { return !!m && window.sha256(m[1]) === CLAVE; } catch { return false; }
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
    { q: "santa", pose: "habla", t: "Amor, ¿me ayudas? Vuelve prontito y lo buscamos juntos entre todos estos regalos." }
  ];

  // En la historia abierta la última frase invita a seguir, no a volver otro día.
  const GUION_ABIERTO = [...GUION.slice(0, -1),
    { q: "santa", pose: "habla", t: "Amor, ¿me ayudas? ¡Busquémoslo juntos entre todos estos regalos!" }];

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

  // El viejito de cuerpo entero (150 × 210). Las poses están en bloqueo.css (.p-busca, .p-rie…).
  const SANTA = `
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
        </g>`;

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
        ${SANTA}
      </g>

      <!-- duende Cascabel, detrás del regalo de arriba de la pila -->
      ${duende("d2", 262, 122, "#c8102e")}

      <!-- la pila de regalos -->
      <g class="pila">
      <rect x="198" y="150" width="62" height="58" rx="4" fill="#c8102e"/><rect x="225" y="150" width="8" height="58" fill="#e9b949"/>
      <rect x="252" y="162" width="58" height="46" rx="4" fill="#2f6fb0"/><rect x="277" y="162" width="8" height="46" fill="#f3ead2"/>
      <rect x="236" y="118" width="54" height="40" rx="4" fill="#e9b949"/><rect x="259" y="118" width="8" height="40" fill="#c8102e"/>
      <path d="M263 118c-10-12-22-8-16 0M263 118c10-12 22-8 16 0" stroke="#c8102e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="282" y="138" width="30" height="26" rx="3" fill="#8a5cc2"/><rect x="295" y="138" width="5" height="26" fill="#e9b949"/>
      <rect x="204" y="134" width="34" height="18" rx="3" fill="#f3ead2"/><rect x="218" y="134" width="6" height="18" fill="#0f4d3a"/>
      </g>
    </svg>`;

  // Punto (en coordenadas del dibujo) de donde sale la nube de cada uno: arriba de su cabeza.
  const ANCLA = { santa: [131, 30], d1: [46, 98], d2: [264, 54] };

  const COLORES = [["#c8102e", "#e9b949"], ["#e9b949", "#c8102e"], ["#2f6fb0", "#f3ead2"], ["#8a5cc2", "#e9b949"], ["#f3ead2", "#0f4d3a"]];

  // Buscar presionando: mientras mantiene el dedo (o la tecla) el viejito escarba y vuelan regalos.
  // También sirve tocar muchas veces. Lo avanzado nunca se pierde.
  const SEGUNDOS = 4.5;
  function buscar({ mesa, taller, escena, boton, d1, d2, lento, alTerminar }) {
    const baston = mesa.querySelector(".baston i");
    let avance = 0, apretado = false, antes = 0, ultimo = 0, n = 0, fin = false;

    function lanza() {
      const t = taller.getBoundingClientRect(), e = escena.getBoundingClientRect(), k = e.width / 320;
      const [c, cinta] = COLORES[n++ % COLORES.length];
      const g = document.createElement("span");
      g.className = "lanzado";
      g.style.cssText = `left:${e.left - t.left + (212 + Math.random() * 70) * k}px;top:${e.top - t.top + 132 * k}px;width:${18 + Math.random() * 16}px;background:linear-gradient(90deg,${c} 40%,${cinta} 40% 60%,${c} 60%)`;
      taller.appendChild(g);
      const x = -(60 + Math.random() * 230) * k + (n % 3 === 0 ? 170 * k : 0), alto = 130 + Math.random() * 130, giro = (Math.random() - .5) * 900;
      g.animate([
        { transform: "translate(0,0) scale(.4)", opacity: 0, easing: "cubic-bezier(.2,.7,.4,1)" },
        { opacity: 1, offset: .1 },
        { transform: `translate(${x * .55}px,${-alto}px) rotate(${giro * .5}deg)`, opacity: 1, offset: .45, easing: "cubic-bezier(.5,0,.8,.5)" },
        { transform: `translate(${x}px,${110 * k}px) rotate(${giro}deg)`, opacity: 0 }
      ], { duration: 1150 }).onfinish = () => g.remove();
      if (navigator.vibrate) try { navigator.vibrate(10); } catch {}
    }

    function suma(x) {
      if (fin) return;
      avance = Math.min(1, avance + x);
      baston.style.setProperty("--p", avance);
      d1.classList.toggle("asoma", avance > .3 && avance < .62); // los duendes se asoman a mirar
      d2.classList.toggle("asoma", avance > .66);
      if (avance >= 1) termina();
    }
    function cuadro(ahora) {
      if (!apretado || fin || !mesa.contains(escena)) return;
      suma(Math.min(ahora - antes, 60) / 1000 / SEGUNDOS);
      antes = ahora;
      if (!lento && !fin && ahora - ultimo > 170) { ultimo = ahora; lanza(); }
      requestAnimationFrame(cuadro);
    }
    function aprieta() {
      if (apretado || fin) return;
      apretado = true; antes = performance.now();
      escena.setAttribute("class", "escena-taller p-busca escarbando");
      mesa.classList.add("apretando", "ya-empezo");
      suma(.03); // un toque corto también cuenta
      if (!lento && !fin) { ultimo = antes; lanza(); }
      requestAnimationFrame(cuadro);
    }
    function suelta() {
      if (!apretado || fin) return;
      apretado = false;
      escena.setAttribute("class", "escena-taller p-pregunta");
      mesa.classList.remove("apretando");
    }
    const tecla = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (e.type === "keydown") aprieta(); else suelta(); } };
    const zona = mesa.parentElement; // toda la pantalla
    const baja = e => { if (e.button === 0) aprieta(); };
    const clic = e => { if (e.detail === 0) suma(.25); }; // lectores de pantalla: solo mandan el clic
    const menu = e => e.preventDefault(); // que al mantener el dedo no salga el menú del celular
    zona.addEventListener("pointerdown", baja);
    zona.addEventListener("contextmenu", menu);
    ["pointerup", "pointercancel", "blur"].forEach(t => addEventListener(t, suelta));
    boton.addEventListener("keydown", tecla); boton.addEventListener("keyup", tecla);
    boton.addEventListener("blur", suelta);
    boton.addEventListener("click", clic);

    function termina() {
      fin = true;
      zona.removeEventListener("pointerdown", baja); zona.removeEventListener("contextmenu", menu);
      ["pointerup", "pointercancel", "blur"].forEach(t => removeEventListener(t, suelta));
      boton.removeEventListener("keydown", tecla); boton.removeEventListener("keyup", tecla);
      boton.removeEventListener("blur", suelta); boton.removeEventListener("click", clic);
      mesa.classList.remove("apretando");
      mesa.classList.add("buscado");
      escena.setAttribute("class", "escena-taller p-pregunta");
      d1.classList.remove("asoma"); d2.classList.remove("asoma");
      setTimeout(alTerminar, 900);
    }
  }

  // El final del taller: un reloj de bolsillo congelado que vuelve a andar hasta dar las doce.
  function reloj(alAbrir) {
    const P = (r, a) => { const t = (a - 90) * Math.PI / 180; return [100 + r * Math.cos(t), 140 + r * Math.sin(t)].map(v => v.toFixed(1)).join(" "); };
    const GIRO = 2600, PARTE = 1900; // ms que giran las agujas y cuándo parten
    const luces = Array.from({ length: 12 }, (_, k) => {
      const h = k + 1, [x, y] = P(61, h * 30).split(" ");
      const cuando = PARTE + GIRO * Math.acos(1 - 2 * (h * 30 - 15) / 345) / Math.PI; // justo cuando pasa la aguja
      return `<circle cx="${x}" cy="${y}" r="${h % 3 ? 4 : 6}" fill="#cdb98a"/><circle class="luz" style="animation-delay:${Math.round(cuando)}ms" cx="${x}" cy="${y}" r="${h % 3 ? 5 : 7.5}" fill="${h % 2 ? "#c8102e" : "#0f6b4f"}"/>`;
    }).join("");
    const cortes = [0, 48, 104, 150, 212, 262, 318, 360];
    const hielo = cortes.slice(1).map((b, i) => {
      const a = cortes[i], m = (a + b) / 2, [x, y] = P(150, m).split(" ").map(Number);
      return `<path class="trozo" style="--x:${(x - 100).toFixed(0)}px;--y:${(y - 40).toFixed(0)}px;--g:${i % 2 ? 160 : -140}deg" d="M106 132L${P(77, a)}A77 77 0 0 1 ${P(77, b)}z"/>`;
    }).join("");
    const capa = document.createElement("div");
    capa.className = "destrabe";
    capa.setAttribute("role", "dialog"); capa.setAttribute("aria-modal", "true"); capa.setAttribute("aria-labelledby", "destrabe-t");
    capa.innerHTML = `
      <div class="destrabe-centro">
        <div class="reloj-caja">
          <div class="estallido" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => {
            const a = i / 18 * Math.PI * 2, r = 135 + (i % 3) * 34;
            return `<i style="--x:${Math.round(Math.cos(a) * r)}px;--y:${Math.round(Math.sin(a) * r)}px"></i>`; }).join("")}</div>
          <svg class="reloj" viewBox="0 0 200 240" aria-hidden="true"><g class="pendulo">
            <path d="M100 0v36" stroke="#c8102e" stroke-width="9"/>
            <path d="M100 34C72 6 46 14 54 30c6 10 28 9 46 4zM100 34c28-28 54-20 46-4-6 10-28 9-46 4z" fill="#c8102e"/><circle cx="100" cy="34" r="8" fill="#8f0b20"/>
            <circle cx="100" cy="50" r="11" fill="none" stroke="#c48a14" stroke-width="5"/>
            <circle cx="100" cy="140" r="90" fill="#c48a14"/><circle cx="100" cy="138" r="87" fill="#e9b949"/><circle cx="100" cy="140" r="77" fill="#f3ead2"/>
            ${luces}
            <g class="aguja hora"><path d="M100 150l-6-12 6-38 6 38z" fill="#0f4d3a"/></g>
            <g class="aguja minuto"><path d="M100 154l-4-14 4-52 4 52z" fill="#8f0b20"/></g>
            <circle cx="100" cy="140" r="6" fill="#c48a14"/>
            <g class="hielo">${hielo}</g>
          </g></svg>
        </div>
        <div class="destrabe-texto">
          <h3 id="destrabe-t">¡Desbloqueaste el tiempo!</h3>
          <p>Ya no hay que esperar más. El viejito pascuero y sus duendes te necesitan.</p>
          <button class="accion" type="button">Buscar mi regalo</button>
        </div>
      </div>`;
    document.body.appendChild(capa);
    const b = capa.querySelector("button");
    const lista = () => b.focus({ preventScroll: true });
    const espera = setTimeout(lista, matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 5100);
    capa.addEventListener("click", e => { // tocar adelanta la animación hasta el final
      if (e.target === b) return;
      clearTimeout(espera);
      capa.getAnimations({ subtree: true }).forEach(a => { try { a.finish(); } catch {} });
      lista();
    });
    b.onclick = () => {
      if (capa.classList.contains("sale")) return;
      clearTimeout(espera);
      capa.classList.add("sale");
      alAbrir();
      setTimeout(() => capa.remove(), 750);
    };
  }

  // Sin alAbrir: taller cerrado (la conversación se repite). Con alAbrir: la historia completa, una vez.
  function mostrar(mesa, alAbrir) {
    const guion = alAbrir ? GUION_ABIERTO : GUION;
    mesa.className = "mesa bloqueo" + (alAbrir ? " historia" : "");
    mesa.innerHTML = `
      <h2>Tu regalo todavía no está listo</h2>
      <p class="dice">${alAbrir ? "El viejito pascuero lo perdió en el taller. ¡Ayúdalo a buscar!" : "El viejito pascuero y sus duendes lo están buscando por todo el taller."}</p>
      <div class="taller">
        ${NUBE}
        ${alAbrir ? `<div class="pista" aria-hidden="true"><svg viewBox="0 0 80 84"><g class="onda-dedo" fill="none" stroke="#f4d58a" stroke-width="3"><circle cx="36" cy="22" r="14"/><circle cx="36" cy="22" r="14"/></g>
          <g class="manito"><path d="M29 24a7 7 0 0 1 14 0v20l16 4c6 2 9 6 8 12l-2 10H31L17 54c-4-5 2-11 7-7l5 4z" fill="#c8102e"/><rect x="28" y="68" width="40" height="13" rx="6" fill="#fbf6ec"/></g></svg></div>` : ""}
        ${ESCENA}
      </div>
      ${alAbrir ? `<div class="baston" aria-hidden="true"><i></i></div>` : ""}
      <button class="pasar" type="button">${alAbrir ? "Mantén presionado para buscar" : "Siguiente ›"}</button>
      ${alAbrir ? "" : `<p class="abre"><b>Muy pronto</b> podrás ayudarlo a buscarlo</p>`}`;

    const taller = mesa.querySelector(".taller");
    const escena = mesa.querySelector(".escena-taller");
    const boton = mesa.querySelector(".pasar");
    const d1 = escena.querySelector(".d1"), d2 = escena.querySelector(".d2");
    const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const empieza = () => conversa({
      taller, escena, boton, guion, quienes: QUIENES, ancla: ANCLA,
      gesto(g, hablando) {
        escena.setAttribute("class", `escena-taller p-${g.pose}${hablando && g.q === "santa" ? " habla-santa" : ""}`);
        [["d1", d1], ["d2", d2]].forEach(([q, d]) => {
          d.classList.toggle("asoma", g.q === q);
          d.classList.toggle("habla", hablando && g.q === q);
        });
      },
      textoFinal: "¡Sí, te ayudo!",
      alFinal: alAbrir && (() => reloj(alAbrir))
    });
    if (!alAbrir) return requestAnimationFrame(empieza);

    escena.setAttribute("class", "escena-taller p-pregunta");
    buscar({ mesa, taller, escena, boton, d1, d2, lento, alTerminar() {
      if (!mesa.contains(escena)) return;
      boton.textContent = "Siguiente ›";
      alSoltar(() => { if (mesa.contains(escena)) empieza(); });
    } });
  }

  // Espera a que levante el dedo, para que ese mismo toque no se salte la primera frase.
  let dedo = false;
  addEventListener("pointerdown", () => { dedo = true; });
  ["pointerup", "pointercancel"].forEach(t => addEventListener(t, () => { dedo = false; }));
  const alSoltar = f => dedo ? setTimeout(() => alSoltar(f), 80) : setTimeout(f, 60);

  // Conversación en nubes: cada frase sale sobre la cabeza de quien habla y se escribe de a poco.
  // Con alFinal es una sola vuelta y la última frase espera su respuesta; sin alFinal se repite.
  // ancla: punto de cada personaje en coordenadas del dibujo (320 de ancho).
  function conversa({ taller, escena, boton, guion, quienes, ancla, gesto, textoFinal, alFinal }) {
    const nube = taller.querySelector(".nube");
    const quien = nube.querySelector(".quien"), dicho = nube.querySelector(".dicho"), resto = nube.querySelector(".resto");
    const puffs = [...taller.querySelectorAll(".puff")];
    const anuncio = taller.querySelector(".sr");
    const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, letra = 0, escribiendo = false, pausa = null, salio = false;

    const vivo = () => !salio && document.body.contains(escena);
    const ultima = () => !!alFinal && i === guion.length - 1;

    // Ubica la nube sobre quien habla y dibuja los puntitos que bajan hasta su cabeza.
    function coloca() {
      if (!vivo()) return;
      const [vx, vy] = ancla[guion[i].q];
      const t = taller.getBoundingClientRect(), e = escena.getBoundingClientRect();
      const k = e.width / 320;
      const ax = e.left - t.left + vx * k, ay = e.top - t.top + vy * k;
      const w = nube.offsetWidth, h = nube.offsetHeight;
      const left = Math.min(Math.max(ax - w / 2, 0), t.width - w);
      const top = Math.max(0, e.top - t.top - 14 - h);
      nube.style.left = left + "px";
      nube.style.top = top + "px";
      nube.style.setProperty("--ox", (ax - left) + "px");
      const bx = Math.min(Math.max(ax, left + 26), left + w - 26), by = top + h;
      [0.3, 0.6, 0.86].forEach((f, n) => {
        puffs[n].style.left = (bx + (ax - bx) * f) + "px";
        puffs[n].style.top = (by + (ay - by) * f) + "px";
      });
    }

    function di(n) {
      clearTimeout(pausa);
      if (alFinal && n >= guion.length) { // un solo final aunque toque dos veces
        salio = true;
        taller.onclick = boton.onclick = null;
        return alFinal();
      }
      i = n % guion.length;
      const g = guion[i];
      quien.textContent = quienes[g.q].nombre;
      dicho.textContent = "";
      resto.textContent = g.t; // ocupa su lugar desde el inicio: la nube no crece mientras se escribe
      anuncio.textContent = quienes[g.q].nombre + ": " + g.t;
      nube.classList.remove("lista", "entra"); void nube.offsetWidth; nube.classList.add("entra");
      taller.classList.add("con-nube");
      coloca();
      letra = 0;
      escribiendo = true;
      gesto(g, true);
      escribe();
    }

    // El texto va apareciendo letra a letra, con pausas en los puntos y comas.
    function escribe() {
      clearTimeout(pausa);
      if (document.hidden || !vivo()) return;
      const t = guion[i].t;
      if (lento) letra = t.length;
      if (letra >= t.length) return termina();
      const c = t[letra++];
      dicho.textContent = t.slice(0, letra);
      resto.textContent = t.slice(letra);
      pausa = setTimeout(escribe, /[.…!?]/.test(c) ? 420 : c === "," ? 220 : 48);
    }

    function termina() {
      clearTimeout(pausa);
      dicho.textContent = guion[i].t; resto.textContent = "";
      escribiendo = false;
      gesto(guion[i], false);
      nube.classList.add("lista");
      if (ultima()) { boton.textContent = textoFinal; boton.classList.add("si"); }
      espera();
    }

    // Después de terminar de hablar, deja la nube un rato para leer con calma.
    function espera() {
      clearTimeout(pausa);
      if (document.hidden || ultima()) return; // la última frase espera su respuesta
      pausa = setTimeout(() => { if (vivo()) di(i + 1); }, 3200 + guion[i].t.length * 32);
    }

    taller.onclick = boton.onclick = () => { if (escribiendo) termina(); else di(i + 1); };

    const alCambiarVisibilidad = () => {
      if (!vivo()) return document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      escena.classList.toggle("pausa", document.hidden);
      if (document.hidden) clearTimeout(pausa);
      else if (escribiendo) escribe(); else espera();
    };
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    const alRedimensionar = () => { if (!vivo()) return removeEventListener("resize", alRedimensionar); coloca(); };
    addEventListener("resize", alRedimensionar);
    di(0);
  }

  const NUBE = `
        <div class="nube" aria-hidden="true">
          <b class="quien"></b>
          <span class="linea"><span class="dicho"></span><span class="resto"></span></span>
          <span class="seguir">toca para seguir ›</span>
        </div>
        <span class="puff" style="--s:13px"></span><span class="puff" style="--s:9px"></span><span class="puff" style="--s:6px"></span>
        <p class="sr" role="status" aria-live="polite"></p>`;

  window.Taller = { SANTA, NUBE, duende, conversa, alSoltar }; // lo usa saco.js
  window.Bloqueo = { activo: () => !ABIERTO && !esMario(), mostrar };
})();
