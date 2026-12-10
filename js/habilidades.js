// =================================
// 1. NAVEGACIÓN ENTRE MÓDULOS
// =================================

const navButtons = document.querySelectorAll(".skills-nav button");
const modules = document.querySelectorAll(".skills-module");

navButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Obtener el módulo seleccionado
        const selectedModule = button.dataset.module;

        // Desactivar todos los botones
        navButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Ocultar todos los módulos
        modules.forEach(module => {
            module.classList.remove("active");
        });

        // Activar el botón seleccionado
        button.classList.add("active");

        // Mostrar el módulo correspondiente
        document.getElementById(selectedModule).classList.add("active");

    });
});