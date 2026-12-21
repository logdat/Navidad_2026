// Chispa busca el regalo pequeño entre montañas de regalos: un corto de 84 segundos que se repite.
// Todo sale de cuadro(t), que dibuja el segundo t completo; así se puede pausar y retomar donde iba.
// Busqueda.montar(elemento) lo echa a andar y devuelve { ir(t) } para ver un segundo cualquiera.
(() => {
  const DURA = 84, ANCHO = 1600, SUELO = 250, E = .62; // E: tamaño de Chispa
  const TONOS = [["#c8102e", "#e9b949"], ["#2f6fb0", "#f3ead2"], ["#e9b949", "#c8102e"], ["#8a5cc2", "#e9b949"], ["#f3ead2", "#0f4d3a"], ["#0f6b4f", "#f3ead2"], ["#c8102e", "#f3ead2"]];

  // ---------- dibujos ----------
  const azar = semilla => () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const caja = (x, y, w, h, [c, l], mono) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x + w / 2 - w * .08}" y="${y}" width="${w * .16}" height="${h}" fill="${l}"/>${
    mono ? `<path d="M${x + w / 2} ${y}c-9-11-19-6-13 0M${x + w / 2} ${y}c9-11 19-6 13 0" stroke="${l}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ""}`;

  // Una montaña es una fila de columnas de cajas; cada una tiene su altura.
  function montana(x0, w, alturas, r) {
    return alturas.map((alto, i) => {
      let y = SUELO, s = "", n = Math.floor(r() * 7);
      const pisos = Math.max(1, Math.round(alto / 30));
      for (let p = 0; p < pisos; p++) {
        const h = alto / pisos; y -= h; n = (n + 1 + Math.floor(r() * 5)) % 7;
        const j = p === pisos - 1 ? 0 : (r() - .5) * 5; // las de abajo, un poco chuecas
        s += caja(+(x0 + i * w + j).toFixed(1), +y.toFixed(1), w - 1, +(h - 1).toFixed(1), TONOS[n], p === pisos - 1 && i % 2 === 1 && alto < 60);
      }
      return s;
    }).join("");
  }

  const M1 = { x: 150, w: 34, h: [28, 58, 88, 118, 146, 172] };
  const M3 = { x: 1250, w: 34, h: [30, 62, 94, 126, 154, 178] };
  const cima = (m, i) => [m.x + m.w * (i + .5), SUELO - m.h[i]];

  // Tobogán de cinta por el otro lado de la primera montaña.
  const TOB = [[352, 78], [410, 84], [452, 248], [575, 251]];
  const bez = p => [0, 1].map(k => (1 - p) ** 3 * TOB[0][k] + 3 * (1 - p) ** 2 * p * TOB[1][k] + 3 * (1 - p) * p * p * TOB[2][k] + p ** 3 * TOB[3][k]);
  const altoTob = x => { let y = SUELO; for (let p = 0; p <= 1; p += .01) { const q = bez(p); if (q[0] <= x) y = q[1]; } return SUELO - y; };

  function fondo() {
    const r = azar(77); let s = "";
    [[-20, 9, 150], [250, 11, 205], [560, 8, 135], [760, 10, 190]].forEach(([x, n, alto]) => {
      s += montana(x, 27, Array.from({ length: n }, (_, i) => Math.max(20, alto * (1 - Math.abs(i - (n - 1) / 2) / (n / 2 + .6)) + r() * 14)), r);
    });
    return s;
  }
  function mundo() {
    const r = azar(2026);
    const baja = Array.from({ length: 6 }, (_, i) => altoTob(M1.x + M1.w * (i + 7)) - 8).filter(h => h > 8);
    const lejos = [150, 122, 90, 58, 30];
    return montana(M1.x, M1.w, [...M1.h, ...baja], r)
      + `<path d="M${TOB[0]}C${TOB[1]} ${TOB[2]} ${TOB[3]}" fill="none" stroke="#8f0b20" stroke-width="13" stroke-linecap="round"/><path d="M${TOB[0]}C${TOB[1]} ${TOB[2]} ${TOB[3]}" fill="none" stroke="#c8102e" stroke-width="8" stroke-linecap="round"/>`
      + montana(690, 24, [34, 62, 74, 66, 30], r)
      + montana(M3.x, M3.w, [...M3.h, ...lejos], r);
  }
  const delante = () => `
    ${caja(694, 222, 30, 28, TONOS[4])}${caja(722, 202, 34, 48, TONOS[0])}${caja(755, 206, 32, 44, TONOS[1])}${caja(786, 226, 28, 24, TONOS[2], true)}
    <path d="M0 252Q60 246 130 251T300 250T520 252T760 249T1000 251T1200 250T1420 252T1600 250V290H0z" fill="#e8e2d0"/>
    <path d="M1068 262q42-32 84 0z" fill="#e8e2d0"/>`;

  const TORRE = [[44, 0], [40, 3], [42, 1], [34, 5], [36, 6], [30, 2], [28, 4]].map(([w, n]) => ({ w, c: TONOS[n] }));

  // ---------- la historia, por tramos ----------
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = p => p * p * (3 - 2 * p);
  const mezcla = (a, b, p) => a + (b - a) * p;
  const quieto = (x, y, o = {}) => () => ({ x, y, ...o });
  const corre = (x0, x1, y = 252) => p => ({ x: mezcla(x0, x1, p), y: y - Math.abs(Math.sin(p * Math.abs(x1 - x0) / 9)) * 2.5, f: x1 > x0 ? -1 : 1, pose: "corre" });
  const salto = ([x0, y0], [x1, y1], alto = 20, o = {}) => p => ({ x: mezcla(x0, x1, p), y: mezcla(y0, y1, p) - Math.sin(p * Math.PI) * alto, f: x1 > x0 ? -1 : 1, pose: "salta", ...o });
  const TRAMOS = [];
  const tramo = (a, b, f) => TRAMOS.push({ a, b, f });

  // Subir una montaña a saltitos: salta, se asoma, salta…
  function sube(m, desde, t0, cada) {
    let antes = desde;
    m.h.forEach((_, i) => {
      const c = cima(m, i), a = t0 + i * cada;
      tramo(a, a + cada * .42, salto(antes, c));
      tramo(a + cada * .42, a + cada, p => ({ x: c[0], y: c[1], f: p > .3 && p < .7 && i % 2 ? 1 : -1, sy: 1 - Math.max(0, .16 - p) * 1.4 }));
      antes = c;
    });
    return antes;
  }

  tramo(0, 5, corre(-30, 112));
  tramo(5, 7.4, p => ({ x: 112, y: 252, f: -1, pose: "visor", r: -5 * suave(lim(p * 3)) }));
  const C1 = sube(M1, [112, 252], 7.4, 1.4);                                          // hasta 15.8
  tramo(15.8, 21, p => ({ x: C1[0], y: C1[1], f: p < .3 || (p > .55 && p < .8) ? -1 : 1, pose: "visor" }));
  tramo(21, 21.5, salto(C1, [352, 76], 12));
  tramo(21.5, 24.4, p => { const q = p ** 1.5, [x, y] = bez(q), [x2, y2] = bez(Math.min(1, q + .02)); return { x, y: y - 3, r: q > .97 ? 0 : Math.atan2(y2 - y, x2 - x) * 57.3 * .8, f: -1, pose: "alza" }; });
  tramo(24.4, 25.6, p => ({ x: mezcla(575, 612, 1 - (1 - p) ** 3), y: 252, f: -1, pose: "alza", r: -10 * (1 - p) }));
  tramo(25.6, 28, corre(612, 684));
  tramo(28, 28.5, salto([684, 252], [752, 198], 34));
  tramo(28.5, 29, p => ({ x: 752, y: mezcla(198, 178, suave(p)), r: 180 * suave(p), pose: "patalea" }));
  const escarba = p => ({ x: 752 + Math.sin(p * 30) * 2, y: 178 + Math.sin(p * 44) * 2.5, r: 180 + Math.sin(p * 26) * 9, pose: "patalea" });
  const muestra = o => p => ({ x: 752, y: mezcla(262, 224, suave(lim(p * 5))), r: p > .45 && p < .8 ? Math.sin(p * 60) * 5 : 0, f: 1, pose: "alza", ...o });
  const seHunde = p => ({ x: 752, y: mezcla(178, 262, p * p), r: 180, pose: "patalea" });
  tramo(29, 33.2, escarba);
  tramo(33.2, 33.6, seHunde);
  tramo(33.6, 37, muestra());
  tramo(37, 37.6, p => ({ x: 752, y: mezcla(224, 178, suave(p)), r: 180 * suave(p), pose: "patalea" }));
  tramo(37.6, 40.6, escarba);
  tramo(40.6, 41, seHunde);
  tramo(41, 44.4, muestra());
  tramo(44.4, 45.1, salto([752, 224], [838, 252], 46));
  tramo(45.1, 47.6, corre(838, 926));
  tramo(47.6, 49, p => ({ x: 926, y: 252, f: -1, pose: "visor", r: -7 * suave(lim(p * 3)) }));

  // La torre se bambolea cada vez más hasta que se cae.
  const CAE = 57.4;
  const ladeo = t => t < 49 ? 0 : Math.sin((t - 49) * 2.1) * mezcla(.15, 1.25, lim((t - 49) / 8));
  const corrida = (i, t) => ladeo(t) * (i + 1) ** 1.45;
  const pisoTorre = (i, t) => i < 0 ? [932, 252] : [960 + corrida(i, t), SUELO - 24 * (i + 1)];
  for (let i = 0; i < 7; i++) {
    const a = 49 + i * .85;
    tramo(a, a + .4, p => { const t = a + p * .4; return salto(pisoTorre(i - 1, t), pisoTorre(i, t), 15)(p); });
    tramo(a + .4, a + .85, p => { const [x, y] = pisoTorre(i, a + .4 + p * .45); return { x, y, f: i % 2 ? 1 : -1, r: ladeo(a) * 6 }; });
  }
  tramo(54.95, CAE, p => { const t = 54.95 + p * (CAE - 54.95), [x, y] = pisoTorre(6, t); return { x, y, f: -1, r: ladeo(t) * 11, pose: "alza" }; });
  const DE = pisoTorre(6, CAE);
  tramo(CAE, 58.7, p => ({ x: mezcla(DE[0], 1110, p), y: mezcla(DE[1], 287, p * p) - Math.sin(p * Math.PI) * 22, r: 360 * p, f: -1, pose: "alza" }));
  tramo(58.7, 61.6, p => ({ x: 1110, y: 287, r: p > .35 ? Math.sin(p * 40) * 7 : 0, f: -1, pose: "" })); // solo el gorro
  tramo(61.6, 62.3, salto([1110, 287], [1110, 252], 34, { f: -1, pose: "alza" }));
  tramo(62.3, 64, p => ({ x: 1110 + Math.sin(p * 70) * 2.5 * (1 - p), y: 252, r: Math.sin(p * 50) * 7 * (1 - p), f: -1 }));
  tramo(64, 65.8, p => ({ x: 1110, y: 252 - Math.abs(Math.sin(p * 9)) * 10 * (1 - p), f: -1, pose: "visor" }));
  tramo(65.8, 68.2, corre(1110, 1232));
  const C3 = sube(M3, [1232, 252], 68.2, .95);                                        // hasta 73.9
  tramo(73.9, 76.6, p => ({ x: C3[0], y: C3[1] - Math.abs(Math.sin(p * 9.4)) * 7, f: Math.sin(p * 13) > 0 ? -1 : 1, pose: "alza" }));
  tramo(76.6, 80, p => ({ x: C3[0], y: C3[1], f: -1, pose: "visor", sy: 1 - .05 * Math.sin(p * 12) ** 2 }));
  tramo(80, DURA, p => ({ x: C3[0], y: C3[1], f: p < .5 ? 1 : -1, pose: "visor" }));

  const LETREROS = [
    [0, "Chispa llega a las montañas de regalos…"], [7.4, "Subiendo la primera montaña"], [15.8, "¿Se verá desde aquí arriba?"], [21, "¡Bajando por la cinta!"],
    [28, "Buscando bien al fondo…"], [34, "Mmm… no, esto es un calcetín"], [37.4, "Más al fondo todavía…"], [41.4, "¡Un cascabel! Pero tampoco es"],
    [45.1, "A ver en esa torre…"], [53, "Uy… uy… uy…"], [CAE, "¡Ups!"], [61.6, "Estoy bien, estoy bien"], [64, "¡Algo pequeñito brilla allá!"],
    [74, "Ah… era una estrellita"], [76.6, "Quedan muchas montañas. ¡A seguir!"]];

  function chispa(t) {
    const s = TRAMOS.find(k => t < k.b) || TRAMOS[TRAMOS.length - 1];
    return { r: 0, f: 1, sy: 1, pose: "", ...s.f(lim((t - s.a) / (s.b - s.a))) };
  }
  // La cámara sigue a Chispa con calma: promedio de dónde está un poco antes y un poco después.
  function camara(t) {
    let x = 0;
    for (let i = -6; i <= 6; i++) x += chispa(lim(t + i * .28, 0, DURA)).x;
    return lim(x / 13 - 150, 0, ANCHO - 320);
  }

  // ---------- montaje ----------
  function montar(el) {
    const T = window.Taller, H = window.Hallazgos;
    const capa = (clase, ancho, dentro) => `<svg class="${clase}" viewBox="0 0 ${ancho} 280" style="width:${ancho / 3.2}%" aria-hidden="true">${dentro}</svg>`;
    const mini = (id, clase) => H.mini(id).replace('<svg class="mini', `<svg x="-14" y="-14" width="28" height="28" class="mini`).replace(/^/, `<g class="${clase}">`) + "</g>";
    const r = azar(5);
    el.classList.add("monte");
    el.innerHTML = `
      ${capa("cielo", 320, `<circle cx="262" cy="46" r="20" fill="#f3ead2"/><circle cx="254" cy="41" r="17" fill="#0b2b20"/>${Array.from({ length: 16 }, () => `<circle cx="${(r() * 320).toFixed(0)}" cy="${(r() * 130).toFixed(0)}" r="${(.6 + r()).toFixed(1)}" fill="#f4d58a"/>`).join("")}`)}
      ${capa("lejos", 1060, fondo())}
      ${capa("mundo", ANCHO, mundo())}
      <svg class="actores" viewBox="0 0 320 280" aria-hidden="true">
        <defs><radialGradient id="farol"><stop stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
        <g class="torre">${TORRE.map(b => `<g>${caja(-b.w / 2, -23, b.w, 23, b.c)}</g>`).join("")}</g>
        <circle class="farol" r="62" fill="url(#farol)"/>
        <g class="trineo"><rect x="-17" y="-4" width="34" height="7" rx="3" fill="#e9b949"/></g>
        <g class="chispita"><g class="cuerpo">${T.corredor()}
          <g class="libre" stroke="#1f6b48" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path class="b-normal" d="M13 -31l11 11"/><path class="b-visor" d="M13 -31l13 -10l-13 -13"/><path class="b-alza" d="M13 -31l11 -30"/></g></g></g>
        ${mini("calcetin", "cosa1")}${mini("cascabel", "cosa2")}
        <g class="volando">${Array.from({ length: 6 }, (_, i) => `<g>${caja(-8, -7, 16, 14, TONOS[i])}</g>`).join("")}</g>
        <g class="aviso-ojo"><path d="M-3 -24h6l-1.5 15h-3z" fill="#e9b949"/><circle cy="-4" r="2.6" fill="#e9b949"/></g>
      </svg>
      ${capa("delante", ANCHO, delante())}
      <div class="noche"></div>
      <svg class="encima" viewBox="0 0 320 280" aria-hidden="true">
        <g class="estrellita"><circle r="11" fill="url(#farol)"/><path d="M0 -7l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.8z" fill="#fff3cf"/></g>
        <g class="nieve-suelta" fill="#fbf6ec">${Array.from({ length: 12 }, (_, i) => `<circle r="${1.6 + i % 3}"/>`).join("")}</g>
        <g class="copos" fill="#f3ead2">${[24, 70, 118, 160, 204, 250, 296].map((x, i) => `<circle class="copo" cx="${x}" cy="-6" r="${1.2 + i % 3 * .5}"/>`).join("")}</g>
      </svg>
      <p class="letrero"></p><div class="blanco"></div>`;
    const $ = q => el.querySelector(q);
    const lejos = $(".lejos"), mundoEl = $(".mundo"), delanteEl = $(".delante"), noche = $(".noche"), blanco = $(".blanco"), letrero = $(".letrero");
    const elfo = $(".chispita"), farol = $(".farol"), trineo = $(".trineo"), ojo = $(".aviso-ojo"), estrella = $(".estrellita");
    const torre = [...$(".torre").children], vuelan = [...$(".volando").children], sueltas = [...$(".nieve-suelta").children], cosas = [$(".cosa1"), $(".cosa2")];
    const pon = (n, x, y, resto = "") => n.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})${resto}`);
    const ve = (n, si) => { n.style.opacity = si; };

    function cuadro(t) {
      const c = chispa(t), cam = camara(t);
      mundoEl.style.transform = delanteEl.style.transform = `translate3d(${-cam / ANCHO * 100}%,0,0)`;
      lejos.style.transform = `translate3d(${-cam * .5 / 1060 * 100}%,0,0)`;
      const x = c.x - cam;
      pon(elfo, x, c.y, ` rotate(${c.r.toFixed(1)}) scale(${E * c.f} ${(E * c.sy).toFixed(3)})`);
      const pose = "chispita " + (c.pose ? "p-" + c.pose : "p-normal");
      if (elfo.getAttribute("class") !== pose) elfo.setAttribute("class", pose);
      const lx = x - 17 * c.f * (Math.abs(c.r) > 90 && c.r < 270 ? 0 : 1), ly = c.y - 18;
      pon(farol, lx, ly);
      noche.style.transform = `translate3d(${((lx - 320) / 640 * 100).toFixed(2)}%,${((Math.min(ly, 240) - 280) / 560 * 100).toFixed(2)}%,0)`;

      const resbala = t > 21.4 && t < 25.6;
      ve(trineo, +resbala); if (resbala) pon(trineo, x, c.y + 1, ` rotate(${c.r.toFixed(1)})`);

      torre.forEach((b, i) => {
        const y0 = SUELO - 24 * i;
        if (t < CAE) return pon(b, 960 + corrida(i, t) - cam, y0, ` rotate(${(ladeo(t) * (i + 1) * .9).toFixed(1)})`);
        const cae = Math.sqrt((SUELO - y0) / 210) || .01, p = Math.min(t - CAE, cae);
        pon(b, 960 + corrida(i, CAE) + (10 + i * 13) * p * (i ? 1 : 0) - cam, y0 + 210 * p * p, ` translate(0 -11) rotate(${(p / cae * 90 * (i % 3 + (i ? 1 : 0))).toFixed(1)}) translate(0 11)`);
      });

      // regalos que tira mientras escarba
      const escarbando = (t > 29 && t < 33.4) || (t > 37.7 && t < 40.8);
      vuelan.forEach((g, i) => {
        const p = (t * .95 + i / 6) % 1;
        ve(g, +(escarbando && p > .04)); if (!escarbando) return;
        const lado = i % 2 ? 1 : -1;
        pon(g, 752 + lado * p * (50 + i * 13) - cam, 196 - Math.sin(p * Math.PI * .8) * (70 + i * 9) + p * p * 60, ` rotate(${(lado * p * 400).toFixed(0)})`);
      });

      // lo que encuentra y no era
      [[33.6, 37], [41, 44.4]].forEach(([a, b], i) => {
        const g = cosas[i], tira = b - .9;
        ve(g, +(t > a && t < b + .5)); if (t <= a || t >= b + .5) return;
        if (t < tira) return pon(g, x + 24 * E, c.y - 61 * E - 14, ` rotate(${(Math.sin(t * 9) * 8).toFixed(1)})`);
        const p = (t - tira) / 1.4;
        pon(g, x + 15 - p * 150, c.y - 52 - Math.sin(p * Math.PI * .75) * 70 + p * p * 90, ` rotate(${(-p * 500).toFixed(0)})`);
      });

      ve(ojo, +(t > 64 && t < 65.6)); pon(ojo, x, c.y - 62, ` scale(${(1 + Math.max(0, .25 - (t - 64)) * 3).toFixed(2)})`);

      // la estrellita: brilla en la cima, y cuando llega le da vueltas y se va
      let ex = C3[0], ey = C3[1] - 8, eo = lim((t - 62.5) / 1.2);
      if (t > 73.2) { const p = t - 73.2; ex += Math.sin(p * 4.2) * lim(p, 0, 1) * 34; ey += -34 - Math.cos(p * 4.2) * 16 * lim(p, 0, 1); eo = 1; }
      if (t > 76.4) { const p = (t - 76.4) / 2; ex += p * 90; ey -= p * p * 130; eo = lim(1.3 - p); }
      ve(estrella, eo); pon(estrella, ex - cam, ey, ` scale(${(.8 + .35 * Math.sin(t * 7)).toFixed(2)})`);

      // nieve que salta al caer y al salir
      const golpe = t > 58.6 && t < 59.6 ? t - 58.6 : t > 61.7 && t < 62.7 ? t - 61.7 : -1;
      sueltas.forEach((n, i) => { ve(n, golpe < 0 ? 0 : lim(1.4 - golpe * 1.5)); if (golpe >= 0) { const a = Math.PI * (1.1 + i / 11 * .8); pon(n, 1110 - cam + Math.cos(a) * 75 * golpe, 248 + Math.sin(a) * 95 * golpe + 130 * golpe * golpe); } });

      const texto = LETREROS.reduce((a, [d, s]) => t >= d ? s : a, "");
      if (letrero.textContent !== texto) { letrero.textContent = texto; letrero.classList.remove("cambia"); void letrero.offsetWidth; letrero.classList.add("cambia"); }
      ve(blanco, Math.max(lim((t - (DURA - 1)) / .9), lim(1 - t / .8)));
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { cuadro(18); return { ir: cuadro }; }
    let t = 0, antes = 0, fijo = false;
    (function anda(ahora) {
      if (!document.body.contains(el)) return;
      if (!fijo) { t = (t + Math.min(ahora - antes || 0, 60) / 1000) % DURA; cuadro(t); }
      antes = ahora;
      requestAnimationFrame(anda);
    })(performance.now());
    return { ir(s) { fijo = true; cuadro(s); } };
  }

  window.Busqueda = { montar, DURA };
})();
