/* =========================================================
   gallery.js — visor ampliado de la galería
   Usa el elemento nativo <dialog> y permite navegar con
   el ratón, los botones y las flechas del teclado.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const visor = document.getElementById("visor-galeria");
    const imagen = document.getElementById("visor-imagen");
    const titulo = document.getElementById("visor-titulo");
    const botones = Array.from(document.querySelectorAll(".boton-galeria"));

    /* Imagen transparente que ocupa el visor mientras está cerrado */
    const PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    if (!visor || !imagen || !titulo || botones.length === 0) return;

    /* Si el navegador no soporta <dialog>, se abre la imagen en otra pestaña */
    if (typeof visor.showModal !== "function") {
        botones.forEach((boton) => {
            boton.addEventListener("click", () => {
                window.open(boton.dataset.imagen, "_blank", "noopener");
            });
        });
        return;
    }

    let indice = 0;
    let disparador = null;

    /* Carga en el visor la imagen que ocupa la posición indicada */
    const mostrar = (posicion) => {
        indice = (posicion + botones.length) % botones.length;
        const boton = botones[indice];
        const miniatura = boton.querySelector("img");

        imagen.src = boton.dataset.imagen;
        imagen.alt = miniatura ? miniatura.alt : "";
        titulo.textContent = boton.dataset.titulo;
    };

    botones.forEach((boton, posicion) => {
        boton.addEventListener("click", () => {
            disparador = boton;
            mostrar(posicion);
            visor.showModal();
        });
    });

    /* Controles del visor */
    visor.addEventListener("click", (evento) => {
        const accion = evento.target.closest("[data-accion]");

        if (accion) {
            const tipo = accion.dataset.accion;
            if (tipo === "cerrar") visor.close();
            if (tipo === "anterior") mostrar(indice - 1);
            if (tipo === "siguiente") mostrar(indice + 1);
            return;
        }

        /* Un clic fuera del marco también cierra el visor */
        if (evento.target === visor) visor.close();
    });

    /* Navegación con las flechas del teclado */
    visor.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") {
            evento.preventDefault();
            mostrar(indice - 1);
        }
        if (evento.key === "ArrowRight") {
            evento.preventDefault();
            mostrar(indice + 1);
        }
    });

    /* Al cerrar, se libera la imagen y el foco vuelve a la miniatura */
    visor.addEventListener("close", () => {
        imagen.src = PLACEHOLDER;
        imagen.alt = "";
        if (disparador) disparador.focus();
    });
});
