const menuBoton = document.getElementById("menuBoton");
const menuDesplegable = document.getElementById("menuDesplegable");

menuBoton.addEventListener("click", () => {

    menuDesplegable.classList.toggle("activo");

    const abierto = menuDesplegable.classList.contains("activo");

    menuBoton.setAttribute("aria-expanded", abierto);

    menuBoton.textContent = abierto ? "✕" : "☰";

});

// CERRAR AL SELECCIONAR UNA PÁGINA
menuDesplegable.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", () => {
        menuDesplegable.classList.remove("activo");
        menuBoton.textContent = "☰";
        menuBoton.setAttribute("aria-expanded", "false");
    });

});