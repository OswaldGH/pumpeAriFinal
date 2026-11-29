// Corazón que se llena con cada toque 💖
const TOTAL_TOQUES = 12;

const botonCorazon = document.getElementById("corazon");
const escenaCarta = document.getElementById("carta");
const escenaRegalo = document.getElementById("regalo");
const leyenda = document.getElementById("leyenda");
const fondo = document.getElementById("corazones-fondo");
const explosionOverlay = document.getElementById("explosion-overlay");
const explosionFotos = document.getElementById("explosion-fotos");
const explosionMensaje = document.getElementById("explosion-mensaje");

const FOTOS_EXPLOSION = [
    "explosion/Captura%20de%20pantalla%202026-11-28%20194534.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20194542.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20194611.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20194615.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20194625.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195112.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195511.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195517.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195709.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195720.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195800.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195809.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195838.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195857.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195906.png",
    "explosion/Captura%20de%20pantalla%202026-11-28%20195915.png"
];

let toques = 0;
let terminado = false;

function actualizarProgreso() {
    const progreso = Math.min(toques / TOTAL_TOQUES, 1);
    botonCorazon.style.setProperty("--progreso", progreso);

    if (progreso === 1) finalizar();
}

function lanzarParticulas(cantidad, disperso) {
    const rect = botonCorazon.getBoundingClientRect();

    for (let i = 0; i < cantidad; i++) {
        const particula = document.createElement("span");
        particula.className = "particula";
        particula.textContent = Math.random() > .5 ? "💗" : "💖";
        particula.style.left = disperso
            ? (Math.random() * 100) + "vw"
            : (rect.left + rect.width / 2 + (Math.random() - .5) * 70) + "px";
        particula.style.top = disperso
            ? (40 + Math.random() * 60) + "vh"
            : (rect.top + rect.height / 2) + "px";
        particula.style.setProperty("--deriva", ((Math.random() - .5) * 90) + "px");
        particula.style.animationDuration = (0.8 + Math.random() * 0.6) + "s";
        document.body.appendChild(particula);
        particula.addEventListener("animationend", () => particula.remove());
    }
}

function agregarFotoExplosion() {
    const img = document.createElement("img");
    const src = FOTOS_EXPLOSION[Math.floor(Math.random() * FOTOS_EXPLOSION.length)];
    const x = 8 + Math.random() * 84;
    const y = 8 + Math.random() * 84;
    const rotacion = (Math.random() * 50 - 25).toFixed(1) + "deg";
    const ancho = 90 + Math.random() * 90;

    img.src = src;
    img.alt = "";
    img.className = "explosion-foto";
    img.style.left = x + "%";
    img.style.top = y + "%";
    img.style.width = "clamp(85px, 24vw, " + ancho.toFixed(0) + "px)";
    img.style.setProperty("--rotacion", rotacion);
    img.style.zIndex = String(1 + explosionFotos.childElementCount);
    explosionFotos.appendChild(img);
}

function iniciarExplosion() {
    explosionFotos.innerHTML = "";
    explosionMensaje.classList.remove("visible");
    explosionOverlay.classList.remove("desvanecer");
    explosionOverlay.classList.add("activa");

    const intervalo = setInterval(agregarFotoExplosion, 220);
    // Agrega algunas de inmediato para que se sienta la explosión
    for (let i = 0; i < 6; i++) agregarFotoExplosion();

    setTimeout(() => {
        clearInterval(intervalo);
        explosionMensaje.classList.add("visible");

        setTimeout(() => {
            explosionOverlay.classList.add("desvanecer");

            setTimeout(() => {
                explosionOverlay.classList.remove("activa", "desvanecer");
                explosionFotos.innerHTML = "";
                explosionMensaje.classList.remove("visible");
                escenaCarta.classList.remove("activa");
                escenaRegalo.classList.add("activa");
                document.body.classList.add("mostrando-regalo");
                window.scrollTo({ top: 0, behavior: "instant" });
            }, 800);
        }, 5000);
    }, 10000);
}

function finalizar() {
    if (terminado) return;
    terminado = true;
    botonCorazon.disabled = true;
    leyenda.textContent = "¡Listo! Tu regalo está casi listo...";
    lanzarParticulas(28, true);

    setTimeout(() => {
        iniciarExplosion();
    }, 900);
}

botonCorazon.addEventListener("click", () => {
    if (terminado) return;

    toques++;
    actualizarProgreso();

    botonCorazon.classList.remove("latido");
    void botonCorazon.offsetWidth; // reinicia la animación
    botonCorazon.classList.add("latido");
    lanzarParticulas(4, false);
});

botonCorazon.addEventListener("animationend", (evento) => {
    if (evento.animationName === "latido") {
        botonCorazon.classList.remove("latido");
    }
});

// Corazones decorativos de fondo
for (let i = 0; i < 14; i++) {
    const corazon = document.createElement("span");
    corazon.textContent = Math.random() > .5 ? "♥" : "♡";
    corazon.style.left = (Math.random() * 100) + "vw";
    corazon.style.fontSize = (14 + Math.random() * 22) + "px";
    corazon.style.animationDuration = (9 + Math.random() * 13) + "s";
    corazon.style.animationDelay = (-Math.random() * 20) + "s";
    fondo.appendChild(corazon);
}

// Carrusel de fotos
const carruselPista = document.getElementById("carrusel-pista");
const carruselPrev = document.getElementById("carrusel-prev");
const carruselNext = document.getElementById("carrusel-next");
const carruselDots = document.getElementById("carrusel-dots");

if (carruselPista && carruselPrev && carruselNext && carruselDots) {
    const slides = Array.from(carruselPista.querySelectorAll(".carrusel-slide"));

    // Orden aleatorio en cada carga
    for (let i = slides.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slides[i], slides[j]] = [slides[j], slides[i]];
    }
    slides.forEach((slide, i) => {
        slide.classList.toggle("activa", i === 0);
        carruselPista.appendChild(slide);
    });

    let indiceActual = 0;
    let inicioX = 0;
    let deltaX = 0;
    let autoCarrusel = null;
    const TIEMPO_CARRUSEL = 4000;
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function detenerAuto() {
        if (autoCarrusel) {
            clearInterval(autoCarrusel);
            autoCarrusel = null;
        }
    }

    function iniciarAuto() {
        detenerAuto();
        if (reducirMovimiento) return;
        autoCarrusel = setInterval(() => mostrarSlide(indiceActual + 1, true), TIEMPO_CARRUSEL);
    }

    function mostrarSlide(nuevoIndice, esAuto = false) {
        slides[indiceActual].classList.remove("activa");
        carruselDots.children[indiceActual].classList.remove("activa");
        carruselDots.children[indiceActual].setAttribute("aria-current", "false");

        indiceActual = (nuevoIndice + slides.length) % slides.length;

        slides[indiceActual].classList.add("activa");
        carruselDots.children[indiceActual].classList.add("activa");
        carruselDots.children[indiceActual].setAttribute("aria-current", "true");

        if (!esAuto) iniciarAuto();
    }

    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carrusel-dot" + (i === 0 ? " activa" : "");
        dot.setAttribute("aria-label", "Ir a la foto " + (i + 1));
        dot.setAttribute("aria-current", i === 0 ? "true" : "false");
        dot.addEventListener("click", () => mostrarSlide(i));
        carruselDots.appendChild(dot);
    });

    iniciarAuto();

    carruselPrev.addEventListener("click", () => mostrarSlide(indiceActual - 1));
    carruselNext.addEventListener("click", () => mostrarSlide(indiceActual + 1));

    const carrusel = document.getElementById("carrusel");
    const ventana = carruselPista.parentElement;
    ventana.addEventListener("touchstart", (e) => {
        inicioX = e.touches[0].clientX;
        deltaX = 0;
        detenerAuto();
    }, { passive: true });

    ventana.addEventListener("touchmove", (e) => {
        deltaX = e.touches[0].clientX - inicioX;
    }, { passive: true });

    ventana.addEventListener("touchend", () => {
        if (Math.abs(deltaX) > 45) {
            mostrarSlide(indiceActual + (deltaX < 0 ? 1 : -1));
        } else {
            iniciarAuto();
        }
        deltaX = 0;
    });

    carrusel.addEventListener("mouseenter", detenerAuto);
    carrusel.addEventListener("mouseleave", iniciarAuto);
}

// Reproducción automática de videos al entrar en pantalla
const videosTimeline = Array.from(document.querySelectorAll(".timeline-video"));

if ("IntersectionObserver" in window && videosTimeline.length > 0) {
    const observerVideos = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const video = entry.target;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
                videosTimeline.forEach((otro) => {
                    if (otro !== video) otro.pause();
                });

                const intento = video.play();
                if (intento && typeof intento.catch === "function") {
                    intento.catch(() => {
                        // Si el navegador bloquea autoplay con sonido, intenta en silencio
                        video.muted = true;
                        video.play().catch(() => {});
                    });
                }
            } else {
                video.pause();
            }
        });
    }, {
        threshold: [0, 0.6, 1]
    });

    videosTimeline.forEach((video) => observerVideos.observe(video));
}
