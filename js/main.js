/* =========================================================
   main.js — comportamiento común del portfolio
   1. Menú de navegación en móvil
   2. Filtros de la página de proyectos
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    iniciarMenu();
    iniciarFiltros();
});

/* Abre y cierra el menú en pantallas pequeñas */
function iniciarMenu() {
    const boton = document.querySelector(".menu-toggle");
    const menu = document.getElementById("menu-principal");
    if (!boton || !menu) return;

    const cerrar = () => {
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
    };

    boton.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", String(abierto));
    });

    /* Al pulsar un enlace, el menú se cierra solo */
    menu.addEventListener("click", (evento) => {
        if (evento.target.closest("a")) cerrar();
    });

    /* Escape cierra el menú y devuelve el foco al botón */
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menu.classList.contains("abierto")) {
            cerrar();
            boton.focus();
        }
    });
}

/* Muestra u oculta las tarjetas de proyecto según la categoría */
function iniciarFiltros() {
    const botones = Array.from(document.querySelectorAll(".filtro"));
    const lista = document.getElementById("lista-proyectos");
    if (!botones.length || !lista) return;

    const tarjetas = Array.from(lista.querySelectorAll(".tarjeta-proyecto"));

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const filtro = boton.dataset.filtro;

            botones.forEach((otro) => {
                const activo = otro === boton;
                otro.classList.toggle("activo", activo);
                otro.setAttribute("aria-pressed", String(activo));
            });

            tarjetas.forEach((tarjeta) => {
                tarjeta.hidden = filtro !== "todos" && tarjeta.dataset.categoria !== filtro;
            });
        });
    });
}
