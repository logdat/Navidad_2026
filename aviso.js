// Prueba de la notificación de Chispa: baja un aviso como los del celular y al tocarlo se abre un chat.
// Todo ocurre dentro de la página: no se envía ningún mensaje real ni se guarda lo que ella responde.
(() => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cara = () => `<span class="cara-chispa"><svg viewBox="-25 -64 50 50" aria-hidden="true">${window.Taller.duende("foto", 0, 0, "#1f6b48")}</svg></span>`;

  const SALUDO = "Probando, probando… ¿te llegó, Amor?";
  // Cada paso: lo que ella puede mandar y lo que contesta Chispa.
  const PASOS = [
    { opciones: ["¡Sí, me llegó!", "Fuerte y claro"], responde: ["¡Funciona! Se me congelan los dedos, pero funciona.", "Cuando encuentre tu regalo te aviso igualito que ahora."] },
    { opciones: ["¿Te falta mucho?", "¿Es muy pequeño?"], responde: ["Mmm… voy en la montaña 3. Son hartas.", "Y es tan chiquitito que ya revisé dos veces adentro de mi gorro."] },
    { opciones: ["¡Tú puedes, Chispa!", "¡Abrígate!"], responde: ["¡Gracias! Ahora sigo con más ganas.", "Ya, corto, que el viejito me está mirando. ¡Atenta al celular!"] }
  ];

  function probar(boton) {
    if (document.querySelector(".aviso-cel, .chat")) return;
    const a = document.createElement("button");
    a.type = "button";
    a.className = "aviso-cel";
    a.innerHTML = `${cara()}<span class="aviso-txt"><b>Duende Chispa</b><small>ahora</small><span>${SALUDO}</span></span>`;
    a.setAttribute("aria-label", `Mensaje del duende Chispa: ${SALUDO} Toca para responder`);
    document.body.appendChild(a);
    if (navigator.vibrate) try { navigator.vibrate([60, 60, 60]); } catch {}
    a.focus({ preventScroll: true });
    a.onclick = () => { a.remove(); chat(boton); };
  }

  function chat(boton) {
    const capa = document.createElement("div");
    capa.className = "chat";
    capa.setAttribute("role", "dialog"); capa.setAttribute("aria-modal", "true"); capa.setAttribute("aria-label", "Mensajes con el duende Chispa");
    capa.innerHTML = `
      <div class="chat-hoja">
        <header>${cara()}<span><b>Duende Chispa</b><small>buscando tu regalo</small></span><button class="chat-cerrar" type="button" aria-label="Cerrar mensajes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></header>
        <div class="chat-msjs" role="log" aria-live="polite"></div>
        <div class="chat-ops"></div>
      </div>`;
    document.body.appendChild(capa);
    const msjs = capa.querySelector(".chat-msjs"), ops = capa.querySelector(".chat-ops");
    const vivo = () => document.body.contains(capa);
    const cierra = () => { document.removeEventListener("keydown", tecla); capa.remove(); if (boton.isConnected) boton.focus({ preventScroll: true }); };
    const tecla = e => { if (e.key === "Escape") cierra(); };
    document.addEventListener("keydown", tecla);
    capa.querySelector(".chat-cerrar").onclick = cierra;
    capa.onclick = e => { if (e.target === capa) cierra(); };

    const pon = (texto, de) => {
      const m = document.createElement("p");
      m.className = "msj " + de;
      m.textContent = texto;
      msjs.appendChild(m);
      msjs.scrollTop = msjs.scrollHeight;
      return m;
    };
    async function dice(texto) {
      const puntos = pon("", "chispa escribiendo");
      puntos.setAttribute("aria-hidden", "true");
      puntos.innerHTML = "<i></i><i></i><i></i>";
      await espera(quieto() ? 200 : 700 + texto.length * 18);
      puntos.remove();
      if (vivo()) pon(texto, "chispa");
    }
    function ofrece(n) {
      ops.innerHTML = "";
      const paso = PASOS[n];
      const textos = paso ? paso.opciones : ["Dejarlo buscar"];
      textos.forEach(t => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = t;
        b.onclick = async () => {
          if (!paso) return cierra();
          ops.innerHTML = "";
          pon(t, "ella");
          capa.querySelector(".chat-cerrar").focus({ preventScroll: true });
          await espera(450);
          for (const r of paso.responde) { if (!vivo()) return; await dice(r); await espera(250); }
          if (vivo()) ofrece(n + 1);
        };
        ops.appendChild(b);
      });
      ops.firstChild.focus({ preventScroll: true });
    }
    pon(SALUDO, "chispa");
    ofrece(0);
  }

  window.Aviso = { probar };
})();
