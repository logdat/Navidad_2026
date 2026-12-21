// Guardar el regalo de Amor en el saco… o casi: cuando ya va entrando, el viejito se acuerda de que
// falta el otro regalo. Conversa con el duende Chispa (que estaba adentro del saco) y él parte a buscarlo.
// Saco.guardar(mesa, regalo, pasa) -> Saco.conversar(...) -> Saco.final(mesa). pasa(fase) guarda el avance.
(() => {
  const lento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const QUIENES = { santa: { nombre: "Viejito pascuero" }, chispa: { nombre: "Duende Chispa" } };
  const ANCLA = { santa: [90, 30], chispa: [262, 58] };

  const GUION = [
    { q: "santa", pose: "pregunta", t: "¡Un momento! No lo puedo guardar todavía… ¡falta el otro regalo!" },
    { q: "santa", pose: "pregunta", t: "¡Ay, no! No vamos a poder llegar a tiempo con los regalos." },
    { q: "chispa", pose: "escucha", t: "Uf, viejito… ¡siempre llegamos tarde!" },
    { q: "santa", pose: "habla", t: "¿Siempre? ¡Pero si el año pasado llegamos justo!" },
    { q: "chispa", pose: "escucha", t: "Sí, justo… para el desayuno." },
    { q: "santa", pose: "rie", t: "¡Jo, jo, jo! Bueno, Amor lo va a entender. ¿Cierto, Amor?" },
    { q: "chispa", pose: "escucha", t: "Claro que lo va a entender. Pero sin el otro regalo no nos podemos ir." },
    { q: "santa", pose: "pregunta", t: "Entonces vamos a tener que devolvernos a buscarlo." },
    { q: "chispa", pose: "escucha", t: "Mmm… es que ese es más pequeño, y tú no cabes por ahí. ¡Tendré que buscarlo yo!" },
    { q: "santa", pose: "habla", t: "¡Gracias, Chispa! Yo cuido este. ¡Abrígate, que está nevando!" }
  ];

  const COPOS = `<g class="copos" fill="#f3ead2">${[[30, 1.6], [96, 1.2], [170, 1.8], [236, 1.3], [300, 1.6]].map(([x, r]) => `<circle class="copo" cx="${x}" cy="-6" r="${r}"/>`).join("")}</g>`;

  // Chispa de cuerpo entero, con piernas y linterna, para correr.
  const corredor = () => `
    <g class="piernas" stroke="#8f0b20" stroke-width="6" stroke-linecap="round" fill="none">
      <path class="pierna" d="M-6 -16v13l-5 0"/><path class="pierna otra" d="M6 -16v13l-5 0"/></g>
    ${window.Taller.duende("corre", 0, -14, "#1f6b48")}
    <g class="linterna"><path d="M-13 -30l-15 2" stroke="#1f6b48" stroke-width="6" stroke-linecap="round"/>
      <path d="M-34 -36a6 6 0 0 1 12 0" fill="none" stroke="#c48a14" stroke-width="2"/><rect x="-35" y="-36" width="14" height="17" rx="3" fill="#c48a14"/><rect x="-32" y="-33" width="8" height="11" rx="2" fill="#fff3cf"/></g>`;

  const escena = () => `
    <svg class="escena-taller carga p-escucha" viewBox="0 0 320 222" aria-hidden="true">
      <defs><clipPath id="boca-saco"><path d="M-90 -200H240V62H109A34 11 0 0 1 41 62H-90z"/></clipPath></defs>
      ${COPOS}
      <ellipse cx="166" cy="210" rx="150" ry="7" fill="#000" opacity=".25"/>
      <g transform="translate(28 34) scale(.82)">${window.Taller.SANTA}</g>
      <g class="alerta"><path d="M88 -4l4 24h6l4-24z" fill="#e9b949"/><circle cx="95" cy="27" r="4.5" fill="#e9b949"/></g>
      <g transform="translate(192 82) scale(.75)"><g class="costal">
        <path d="M22 160c-12-40 4-80 28-96h50c24 16 40 56 28 96z" fill="#8f5a2a"/>
        <path d="M40 150c-6-28 2-56 18-74" stroke="#6e4220" stroke-width="3" fill="none" opacity=".6"/>
        <path d="M86 112h26v26H86z" fill="#a46d36" stroke="#6e4220" stroke-width="2" stroke-dasharray="4 3"/>
        <ellipse cx="75" cy="62" rx="34" ry="11" fill="#3d2410"/>
        <path d="M41 62c0-8 15-14 34-14s34 6 34 14" stroke="#a46d36" stroke-width="5" fill="none"/>
        <g clip-path="url(#boca-saco)"><g transform="translate(75 80) scale(1.3) translate(-75 -80)">${window.Taller.duende("chispa", 75, 80, "#1f6b48")}</g></g>
        <path d="M41 62c0 7 15 12 34 12s34-5 34-12" stroke="#b57a40" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g></g>
      <g class="corredor">${corredor()}</g>
    </svg>`;

  // El regalo es un botón encima del dibujo; su centro se mueve en coordenadas del dibujo.
  const CASA = [89, -42], MANO = [160, 58], BOCA = [248, 92];
  function mueve(g, svg, [x, y], escala = 1) {
    const k = svg.getBoundingClientRect().width / 320;
    return `translate(${(x - CASA[0]) * k}px, ${(y - CASA[1]) * k}px) scale(${escala})`;
  }

  function pinta(mesa, regalo, titulo, frase, boton) {
    mesa.className = "mesa bloqueo historia con-saco";
    mesa.innerHTML = `
      <h2>${titulo}</h2>
      <p class="dice">${frase}</p>
      <div class="taller">
        ${window.Taller.NUBE}
        <div class="lienzo">
          ${escena()}
          <svg class="guia" viewBox="0 0 320 222" aria-hidden="true"><path d="M136 -40C200 -58 246 -20 248 84" fill="none" stroke="#f4d58a" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 10"/><path d="M239 76l9 13 9-13" fill="none" stroke="#f4d58a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <button class="arrastra" type="button" aria-label="Tu regalo. Arrástralo al saco o tócalo para guardarlo">${regalo}</button>
        </div>
      </div>
      <button class="pasar" type="button">${boton}</button>`;
    return { svg: mesa.querySelector(".escena-taller"), g: mesa.querySelector(".arrastra"), taller: mesa.querySelector(".taller"), boton: mesa.querySelector(".pasar") };
  }

  function guardar(mesa, regalo, pasa) {
    const { svg, g, boton } = pinta(mesa, regalo, "¡El viejito pascuero encontró tu regalo!", "Ayúdalo a guardarlo: arrástralo hasta el saco.", "Guardar en el saco");
    svg.setAttribute("class", "escena-taller p-rie");
    boton.classList.add("si");
    boton.focus({ preventScroll: true });
    const costal = svg.querySelector(".costal");
    let ini = null, movio = false, listo = false;

    const cerca = () => {
      const a = g.getBoundingClientRect(), b = costal.getBoundingClientRect();
      const cx = a.left + a.width / 2, cy = a.top + a.height / 2;
      return cx > b.left - 10 && cx < b.right + 10 && cy > b.top - 50 && cy < b.bottom;
    };
    g.addEventListener("pointerdown", e => {
      if (listo) return;
      ini = { x: e.clientX, y: e.clientY }; movio = false;
      g.setPointerCapture(e.pointerId); g.classList.remove("vuelve");
    });
    g.addEventListener("pointermove", e => {
      if (!ini || listo) return;
      const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) { movio = true; mesa.classList.add("moviendo"); }
      g.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
      costal.classList.toggle("espera", cerca());
    });
    const suelta = () => {
      if (!ini || listo) return;
      ini = null;
      if (!movio) return;
      if (cerca()) return casi();
      costal.classList.remove("espera"); mesa.classList.remove("moviendo");
      g.classList.add("vuelve"); g.style.transform = "";
    };
    g.addEventListener("pointerup", suelta);
    g.addEventListener("pointercancel", suelta);
    g.addEventListener("click", () => { if (!movio) casi(); });
    boton.onclick = casi;

    // Va entrando… y se arrepiente.
    async function casi() {
      if (listo) return;
      listo = true;
      pasa("falta");
      mesa.classList.add("moviendo", "guardando");
      costal.classList.add("espera");
      const desde = g.style.transform || "translate(0,0) scale(1)";
      const arriba = mueve(g, svg, [BOCA[0], BOCA[1] - 46], .75), adentro = mueve(g, svg, [BOCA[0], BOCA[1] + 33], .66);
      const vuela = async (cuadros, op) => { const a = g.animate(cuadros, { fill: "forwards", ...op }); try { await a.finished; } catch {} };
      if (!lento()) {
        await vuela([
          { transform: desde, clipPath: "inset(-20% -20% -20% -20%)", easing: "cubic-bezier(.3,0,.3,1)" },
          { transform: arriba, clipPath: "inset(-20% -20% -20% -20%)", offset: .55, easing: "cubic-bezier(.4,0,.6,1)" },
          { transform: adentro, clipPath: "inset(-20% -20% 42% -20%)" }
        ], { duration: 1050 });
        // se queda helado: se le abren los ojos y sale el signo
        svg.setAttribute("class", "escena-taller p-pregunta helado");
        costal.classList.remove("espera");
        await new Promise(r => setTimeout(r, 950));
        svg.setAttribute("class", "escena-taller carga p-pregunta");
        await vuela([
          { transform: adentro, clipPath: "inset(-20% -20% 42% -20%)", easing: "cubic-bezier(.2,.7,.4,1)" },
          { transform: mueve(g, svg, [212, 4], .8), clipPath: "inset(-20% -20% -20% -20%)", offset: .5, easing: "cubic-bezier(.5,0,.7,.6)" },
          { transform: mueve(g, svg, MANO, .64), clipPath: "inset(-20% -20% -20% -20%)" }
        ], { duration: 750 });
      }
      if (!mesa.contains(svg)) return;
      window.Taller.alSoltar(() => { if (mesa.contains(svg)) conversar(mesa, regalo, pasa); });
    }
  }

  function conversar(mesa, regalo, pasa) {
    const { svg, g, taller, boton } = pinta(mesa, regalo, "¡Falta un regalo!", "", "Siguiente ›");
    mesa.classList.add("conversando");
    g.disabled = true; g.setAttribute("aria-hidden", "true");
    const enMano = () => { g.style.transform = mueve(g, svg, MANO, .64); };
    enMano();
    const alGirar = () => mesa.contains(svg) ? enMano() : removeEventListener("resize", alGirar);
    addEventListener("resize", alGirar);
    const chispa = svg.querySelector(".chispa"), costal = svg.querySelector(".costal");
    let salio = false;
    window.Taller.conversa({
      taller, escena: svg, boton, guion: GUION, quienes: QUIENES, ancla: ANCLA,
      gesto(q, hablando) {
        svg.setAttribute("class", `escena-taller carga p-${q.pose}${hablando && q.q === "santa" ? " habla-santa" : ""}`);
        if (q.q === "chispa" && !salio) { salio = true; chispa.classList.add("asoma"); costal.classList.add("sorpresita"); }
        chispa.classList.toggle("habla", hablando && q.q === "chispa");
      },
      textoFinal: "¡Corre, Chispa!",
      alFinal() {
        pasa("listo");
        taller.classList.remove("con-nube");
        boton.disabled = true; boton.classList.add("oculto");
        if (lento()) return final(mesa);
        // se mete al saco, sale de un salto y parte corriendo
        chispa.classList.remove("asoma", "habla");
        costal.classList.remove("sorpresita"); void svg.getBoundingClientRect(); costal.classList.add("sorpresita");
        svg.setAttribute("class", "escena-taller carga p-escucha partio");
        setTimeout(() => { if (mesa.contains(svg)) final(mesa); }, 3300);
      }
    });
  }

  function final(mesa) {
    mesa.className = "mesa bloqueo panel";
    mesa.innerHTML = `
      <div class="monte-aqui" aria-hidden="true"></div>
      <h2>Chispa salió a buscar tu otro regalo</h2>
      <p class="dice">Es algo pequeño entre montañas y montañas de regalos.</p>
      <p class="promesa">Apenas lo encuentre, te llegará una notificación del duende.</p>
      <button class="probar" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6c0 6-2.5 7-2.5 8h17c0-1-2.5-2-2.5-8a6 6 0 0 0-6-6z" fill="#e9b949"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0z" fill="#fff3cf"/></svg>Probar la notificación</button>`;
    window.Busqueda.montar(mesa.querySelector(".monte-aqui"));
    const probar = mesa.querySelector(".probar");
    probar.onclick = () => window.Aviso.probar(probar);
  }

  window.Taller.corredor = corredor; // lo usa busqueda.js
  window.Saco = { guardar, conversar, final };
})();
