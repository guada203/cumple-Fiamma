/* CONFIGURACIÓN: datos que usan los enlaces y el countdown.
   Los textos visibles se editan directamente en index.html. */
const CONFIG = {
  fechaISO: "2026-12-06T11:30:00-03:00",
  whatsapp: "5493794913037",
  mensajeWA: "¡Hola Fiamma! Sí, confirmo a ser parte de la fiebre Bieber!!",
  mapaUrl: "https://maps.app.goo.gl/itQaKa5Fnf1F4kUm8",
  cancion: "audio/cancion.mp3"
};

(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);

  const anio = byId("copyright-year");
  if (anio) anio.textContent = String(new Date().getFullYear());

  // Enlaces de WhatsApp y mapas.
  function enlaceWA(mensaje) {
    return "https://wa.me/" + encodeURIComponent(CONFIG.whatsapp) +
      "?text=" + encodeURIComponent(mensaje);
  }

  const rsvp = byId("rsvp-link");
  if (rsvp) rsvp.href = enlaceWA(CONFIG.mensajeWA);

  const guestbook = byId("guestbook-link");
  if (guestbook) {
    guestbook.href = enlaceWA(
      "¡Firmo tu guestbook! Bieber Fever para siempre ♥ ¡Nos vemos en tu cumple!"
    );
  }

  const mapa = byId("map-link");
  const mapaInline = byId("map-inline");
  if (CONFIG.mapaUrl) {
    if (mapa) mapa.href = CONFIG.mapaUrl;
    if (mapaInline) mapaInline.href = CONFIG.mapaUrl;
  } else {
    if (mapa) mapa.hidden = true;
    if (mapaInline) mapaInline.hidden = true;
  }

  // Si falta una foto, se muestra un cartel con el archivo esperado.
  function mostrarFallback(img) {
    if (!img || img.dataset.fallback === "si") return;
    img.dataset.fallback = "si";
    const figure = img.closest("figure");
    if (!figure) return;
    img.hidden = true;
    const cartel = document.createElement("div");
    cartel.className = "photo-placeholder";
    cartel.textContent = img.getAttribute("src") || "img/foto.jpg";
    figure.insertBefore(cartel, img);
  }

  document.querySelectorAll(".polaroid img").forEach((img) => {
    img.addEventListener("error", () => mostrarFallback(img));
    if (img.complete && img.naturalWidth === 0) mostrarFallback(img);
  });

  // Cuenta regresiva.
  const caja = byId("countdown");
  const llegada = byId("countdown-done");
  const aviso = byId("countdown-note");
  const objetivo = new Date(CONFIG.fechaISO);

  function ponerNumero(id, valor) {
    const elemento = byId(id);
    if (elemento) elemento.textContent = String(valor).padStart(2, "0");
  }

  if (!caja || Number.isNaN(objetivo.getTime())) {
    if (caja) caja.hidden = true;
    if (aviso) aviso.hidden = false;
  } else {
    function actualizar() {
      const restante = objetivo.getTime() - Date.now();
      if (restante <= 0) {
        caja.hidden = true;
        if (llegada) llegada.hidden = false;
        if (aviso) aviso.hidden = true;
        return true;
      }
      const segundos = Math.floor(restante / 1000);
      ponerNumero("days", Math.floor(segundos / 86400));
      ponerNumero("hours", Math.floor((segundos % 86400) / 3600));
      ponerNumero("minutes", Math.floor((segundos % 3600) / 60));
      ponerNumero("seconds", segundos % 60);
      return false;
    }

    if (!actualizar()) {
      const temporizador = window.setInterval(() => {
        if (actualizar()) window.clearInterval(temporizador);
      }, 1000);
    }
  }

  // Reproductor: nunca arranca solo y avisa si no hay archivo.
  const audio = byId("player");
  const botonPlay = byId("play-btn");
  const estado = byId("player-status");

  if (audio && botonPlay && estado) {
    if (audio.getAttribute("src") !== CONFIG.cancion) {
      audio.setAttribute("src", CONFIG.cancion);
    }

    const fallar = () => {
      estado.textContent = "Poné tu canción en " + CONFIG.cancion;
      botonPlay.textContent = "▶ Darle play";
    };

    audio.addEventListener("error", fallar);
    audio.addEventListener("playing", () => {
      estado.textContent = "¡Tu hit del 2010 está sonando!";
      botonPlay.textContent = "⏸ Pausar";
    });
    audio.addEventListener("pause", () => {
      botonPlay.textContent = "▶ Darle play";
      if (audio.currentTime > 0 && !audio.ended) estado.textContent = "Pausado";
    });

    botonPlay.addEventListener("click", () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }
      estado.textContent = "Cargando...";
      let reproduccion;
      try {
        reproduccion = audio.play();
      } catch (error) {
        fallar();
        return;
      }
      if (reproduccion && typeof reproduccion.catch === "function") {
        reproduccion.catch(fallar);
      }
    });
  }

  // Contador con base 1337; file:// puede bloquear localStorage.
  const lcd = byId("hit-counter");
  if (lcd) {
    let visitas = 0;
    try {
      const guardadas = parseInt(window.localStorage.getItem("bieber-fever-visits"), 10);
      if (Number.isFinite(guardadas) && guardadas > 0) visitas = guardadas;
      window.localStorage.setItem("bieber-fever-visits", String(visitas + 1));
    } catch (error) {
      visitas = 0;
    }
    const total = 1337 + visitas;
    const digitos = String(total).padStart(6, "0");
    lcd.querySelectorAll("span").forEach((digito, indice) => {
      digito.textContent = digitos.charAt(indice);
    });
    lcd.setAttribute("aria-label", "Cantidad de visitas: " + total);
  }

  // Estela de cursor solo con puntero fino y sin movimiento reducido.
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia &&
    window.matchMedia("(pointer: fine)").matches;
  const estela = byId("cursor-trail");

  if (estela && finePointer && !reduceMotion) {
    const marcas = ["✦", "♥"];
    let ultimo = 0;
    document.addEventListener("mousemove", (evento) => {
      const ahora = Date.now();
      if (ahora - ultimo < 55) return;
      ultimo = ahora;
      if (estela.childElementCount >= 18) {
        estela.removeChild(estela.firstElementChild);
      }
      const marca = document.createElement("span");
      marca.className = "cursor-spark";
      marca.setAttribute("aria-hidden", "true");
      marca.textContent = marcas[Math.floor(Math.random() * marcas.length)];
      marca.style.left = evento.clientX + "px";
      marca.style.top = evento.clientY + "px";
      estela.appendChild(marca);
      window.setTimeout(() => {
        if (marca.parentNode) marca.parentNode.removeChild(marca);
      }, 800);
    }, { passive: true });
  }
})();
