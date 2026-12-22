/* =========================================================
   nuit. — Lo común a todas las páginas: HTTPS y cookies
   ========================================================= */
(() => {
  // Respaldo por si el hosting no redirige solo a HTTPS. No actúa en localhost ni en una IP local.
  const { protocol, hostname, href } = location;
  if (protocol === "http:" && /\.[a-z]{2,}$/i.test(hostname) && !/\.(local|localhost|test)$/i.test(hostname)) {
    location.replace(href.replace(/^http:/, "https:"));
    return;
  }

  // ---------- Analítica ----------
  // Todavía no hay ninguna. Mientras sea null no se carga nada, la web no usa
  // cookies y el aviso no aparece, porque no habría nada que aceptar.
  // Cuando se elija la herramienta:
  //   1. const ANALITICA = { nombre: "…", iniciar() { cargarScript("https://…"); } };
  //   2. sumar su dominio a la Content-Security-Policy de las tres páginas
  //   3. actualizar los puntos 3 y 6 de privacidad.html
  const ANALITICA = null;

  function cargarScript(src) {
    const s = document.createElement("script");
    s.src = src; s.async = true;
    document.head.append(s);
  }

  // ---------- Consentimiento ----------
  if (!ANALITICA) return;
  const CLAVE = "nuit_cookies"; // "si" o "no"
  const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
  const guardar = v => { try { localStorage.setItem(CLAVE, v); } catch {} };
  let iniciada = false;
  const iniciar = () => { if (!iniciada) { iniciada = true; ANALITICA.iniciar(cargarScript); } };

  function mostrarAviso() {
    if (document.querySelector(".cookies")) return;
    const aviso = document.createElement("section");
    aviso.className = "cookies";
    aviso.setAttribute("aria-label", "Cookies");
    aviso.innerHTML = `
      <p><strong>¿Nos dejás medir las visitas?</strong> Usamos cookies de analítica para saber qué se ve y mejorar la web. Si no aceptás, no se cargan y todo funciona igual. <a href="privacidad.html#terceros">Más información</a></p>
      <div><button class="btn btn-linea" data-cookies="no">Rechazar</button><button class="btn btn-linea" data-cookies="si">Aceptar</button></div>`;
    aviso.addEventListener("click", e => {
      const v = e.target.closest("[data-cookies]")?.dataset.cookies;
      if (!v) return;
      guardar(v);
      aviso.remove();
      if (v === "si") iniciar();
      else if (iniciada) location.reload(); // retiró el permiso: se recarga sin la analítica
    });
    document.body.append(aviso);
  }

  const pie = document.querySelector(".pie-legal > span:last-child");
  if (pie) {
    const b = document.createElement("button");
    b.textContent = "Preferencias de cookies";
    b.addEventListener("click", mostrarAviso);
    pie.append(b);
  }
  const eleccion = leer();
  if (eleccion === "si") iniciar();
  else if (eleccion !== "no") mostrarAviso();
})();
