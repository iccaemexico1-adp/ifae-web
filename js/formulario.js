/* ==========================================================
   Archivo: formulario.js
   Formulario de contacto (contacto.html)

   1. Llena "Curso o certificación" cuando el visitante llega
      desde un boton "Solicitar información"
      (contacto.html?curso=... o ?certificacion=...).
   2. Envia el formulario a Web3Forms sin recargar la pagina
      y muestra un mensaje de exito o error.

   Si agregas un curso o certificacion nuevo con su boton
   "Solicitar información", agrega aqui su clave y su nombre.
========================================================== */

const CURSOS = {
    "plc-hmi": "Curso básico de Programación de PLC y HMI",
    "electricidad-basica": "Electricidad Básica",
    "instalaciones-residenciales": "Desarrollo de Instalaciones Eléctricas Residenciales",
    "electricidad-industrial": "Electricidad Industrial",
    "calculo-circuitos": "Cálculo de Circuitos Eléctricos",
    "control-motores": "Curso de Control Eléctrico de Motores",
    "proyectos-residenciales": "Diseño de Proyectos Eléctricos Residenciales",
    "proyectos-industriales": "Diseño de Proyectos Eléctricos Industriales",
    "tableros-electricos": "Diseño y Fabricación de Tableros Eléctricos de Fuerza y Control",
    "robotica": "Curso de Robótica para Niños y Adolescentes"
};

const CERTIFICACIONES = {
    "ec1011": "EC1011 - Manejo de instalaciones eléctricas avanzadas",
    "ec0304": "EC0304 - Operación de controlador lógico programable",
    "ec0955": "EC0955 - Diseño de sistemas de alarma y detección de incendio",
    "ec0736": "EC0736 - Instalación de máquinas eléctricas y equipos de control",
    "ec0118": "EC0118 - Instalaciones eléctricas en edificación de vivienda",
    "ec0648": "EC0648 - Mantenimiento a circuitos de control",
    "ec0368": "EC0368 - Dirección de montaje de equipos e instalaciones eléctricas"
};

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("form-solicitud");

    if (!formulario) {
        return;
    }

    const estado = formulario.querySelector(".formulario-estado");
    const boton = formulario.querySelector('button[type="submit"]');
    const textoBoton = boton.innerHTML;


    /* ---------- 1. Llenado automatico del programa ---------- */

    const parametros = new URLSearchParams(window.location.search);
    const curso = parametros.get("curso");
    const certificacion = parametros.get("certificacion");

    if (curso && CURSOS[curso]) {
        formulario.programa.value = CURSOS[curso];
        formulario.interes.value = "curso";
    } else if (certificacion && CERTIFICACIONES[certificacion]) {
        formulario.programa.value = CERTIFICACIONES[certificacion];
        formulario.interes.value = "certificacion";
    }


    /* ---------- 2. Envio a Web3Forms ---------- */

    function mostrarEstado(tipo, mensaje) {
        estado.className = "formulario-estado formulario-estado-" + tipo;
        estado.textContent = mensaje;
    }

    formulario.addEventListener("submit", async (evento) => {

        evento.preventDefault();

        // Trampa anti-bots marcada: se ignora en silencio
        if (formulario.botcheck.checked) {
            return;
        }

        const interes = formulario.interes;

        // Nombres legibles para el correo que llega a IFAE
        const datos = {
            access_key: formulario.access_key.value,
            subject: formulario.subject.value,
            from_name: formulario.from_name.value,
            replyto: formulario.correo.value,
            "Nombre": formulario.nombre.value,
            "Teléfono": formulario.telefono.value,
            "Correo": formulario.correo.value,
            "Me interesa": interes.options[interes.selectedIndex].text.trim(),
            "Curso o certificación": formulario.programa.value || "No especificado",
            "Mensaje": formulario.mensaje.value,
            "Acepta uso de datos": "Sí"
        };

        boton.disabled = true;
        boton.innerHTML = 'Enviando... <i class="fa-solid fa-spinner fa-spin"></i>';
        mostrarEstado("enviando", "Enviando tu solicitud...");

        try {
            const respuesta = await fetch(formulario.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            if (respuesta.ok && resultado.success) {
                formulario.reset();
                mostrarEstado(
                    "exito",
                    "¡Gracias! Recibimos tu solicitud y te contactaremos pronto."
                );
            } else {
                throw new Error(resultado.message || "Error de envío");
            }

        } catch (error) {
            mostrarEstado(
                "error",
                "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por " +
                "WhatsApp al 725 690 9718 o a Atencionaclientes@institutoifae.com."
            );
        } finally {
            boton.disabled = false;
            boton.innerHTML = textoBoton;
        }
    });
});
