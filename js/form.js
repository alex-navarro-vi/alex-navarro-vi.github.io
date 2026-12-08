/* =========================================================
   form.js — validación del formulario de contacto
   La validación real la hace HTML5 (required, type, minlength,
   maxlength y pattern). Aquí solo se mejora la experiencia:
   - marca los campos al salir de ellos para mostrar el error
   - muestra un mensaje de confirmación sin recargar la página
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario-contacto");
    if (!formulario) return;

    const avisoExito = document.getElementById("mensaje-exito");
    const campos = Array.from(formulario.querySelectorAll("input, textarea"));

    /* A partir de la primera interacción se muestran los errores */
    campos.forEach((campo) => {
        campo.addEventListener("blur", () => campo.classList.add("tocado"));
        campo.addEventListener("input", () => {
            if (campo.validity.valid) campo.classList.remove("tocado");
        });
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        /* Si algo no cumple las restricciones, el navegador muestra el aviso */
        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        formulario.reset();
        campos.forEach((campo) => campo.classList.remove("tocado"));

        if (avisoExito) {
            avisoExito.hidden = false;
            avisoExito.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    });
});
