"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const header = document.getElementById("header");
    const botonMenu = document.getElementById("boton-menu");
    const menu = document.getElementById("menu-principal");

    if (!header || !botonMenu || !menu) {
        return;
    }


    /*
     * Abrir y cerrar el menú móvil.
     */

    botonMenu.addEventListener("click", () => {

        const menuAbierto = menu.classList.toggle("abierto");

        botonMenu.classList.toggle("abierto", menuAbierto);

        botonMenu.setAttribute(
            "aria-expanded",
            menuAbierto.toString()
        );

    });


    /*
     * Cerrar el menú después de seleccionar un enlace.
     */

    const enlacesMenu = menu.querySelectorAll("a");

    enlacesMenu.forEach((enlace) => {

        enlace.addEventListener("click", () => {

            menu.classList.remove("abierto");
            botonMenu.classList.remove("abierto");

            botonMenu.setAttribute("aria-expanded", "false");

        });

    });


    /*
     * Cambiar el encabezado al desplazarse.
     */

    const actualizarHeader = () => {

        if (window.scrollY > 40) {
            header.classList.add("header-scroll");
        } else {
            header.classList.remove("header-scroll");
        }

    };

    actualizarHeader();

    window.addEventListener("scroll", actualizarHeader);


    /*
     * Cerrar el menú al presionar Escape.
     */

    document.addEventListener("keydown", (evento) => {

        if (evento.key !== "Escape") {
            return;
        }

        menu.classList.remove("abierto");
        botonMenu.classList.remove("abierto");

        botonMenu.setAttribute("aria-expanded", "false");

    });

});