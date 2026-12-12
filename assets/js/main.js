/* =========================================================
   DataMind CR - main.js
   Proyecto final de Desarrollo Web I
   - Galería: filtros por categoría y reinicio
   - Contacto: validación del formulario y envío simulado
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  iniciarGaleria();
  iniciarFormularioContacto();
});

/* ---------------------------------------------------------
   GALERÍA (galeria.html)
   --------------------------------------------------------- */
function iniciarGaleria() {
  const botonesFiltro = document.querySelectorAll(".boton-filtro");
  const botonReiniciar = document.getElementById("boton-reiniciar-galeria");
  const estado = document.getElementById("estado-galeria");
  const figuras = document.querySelectorAll(".galeria-figura");

  // Si no estamos en la página de galería, no hacemos nada
  if (botonesFiltro.length === 0 || figuras.length === 0) {
    return;
  }

  const nombresCategorias = {
    "todas": "todas las categorías",
    "analisis": "Análisis de datos",
    "inteligencia-artificial": "Inteligencia artificial",
    "automatizacion": "Automatización"
  };

  // Muestra solo las imágenes de la categoría elegida
  function aplicarFiltro(filtro) {
    let visibles = 0;

    figuras.forEach(function (figura) {
      const elemento = figura.closest(".galeria-elemento");
      const coincide = filtro === "todas" || figura.dataset.categoria === filtro;

      elemento.hidden = !coincide;
      if (coincide) {
        visibles++;
      }
    });

    // Marca como presionado solo el botón activo
    botonesFiltro.forEach(function (boton) {
      const activo = boton.dataset.filtro === filtro;
      boton.setAttribute("aria-pressed", activo ? "true" : "false");
    });

    actualizarEstado(filtro, visibles);
  }

  // Actualiza el mensaje que leen los lectores de pantalla
  function actualizarEstado(filtro, visibles) {
    const textoImagen = visibles === 1 ? "imagen" : "imágenes";

    if (filtro === "todas") {
      estado.textContent = "Mostrando las " + visibles + " " + textoImagen + ".";
    } else {
      estado.textContent = "Mostrando " + visibles + " " + textoImagen +
        " de la categoría " + nombresCategorias[filtro] + ".";
    }
  }

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
      aplicarFiltro(boton.dataset.filtro);
    });
  });

  // Vuelve a mostrar todo y lleva el foco al botón "Todas"
  if (botonReiniciar) {
    botonReiniciar.addEventListener("click", function () {
      aplicarFiltro("todas");
      const botonTodas = document.getElementById("filtro-todas");
      if (botonTodas) {
        botonTodas.focus();
      }
    });
  }

  // Estado inicial
  aplicarFiltro("todas");
}

/* ---------------------------------------------------------
   FORMULARIO DE CONTACTO (contacto.html)
   --------------------------------------------------------- */
function iniciarFormularioContacto() {
  const formulario = document.getElementById("formulario-contacto");
  const confirmacion = document.getElementById("confirmacion-envio");

  // Si no estamos en la página de contacto, no hacemos nada
  if (!formulario) {
    return;
  }

  // Desactivamos la validación nativa para usar nuestros mensajes
  formulario.setAttribute("novalidate", "");

  const campos = {
    nombre: document.getElementById("campo-nombre"),
    correo: document.getElementById("campo-correo"),
    asunto: document.getElementById("campo-asunto"),
    mensaje: document.getElementById("campo-mensaje")
  };

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Cada función devuelve el mensaje de error, o "" si el valor es válido
  const validadores = {
    nombre: function (valor) {
      if (valor === "") return "Escribe tu nombre completo.";
      if (valor.length < 3) return "El nombre debe tener al menos 3 caracteres.";
      if (valor.length > 80) return "El nombre no puede superar los 80 caracteres.";
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'.-]+$/.test(valor)) {
        return "El nombre solo puede contener letras y espacios.";
      }
      return "";
    },
    correo: function (valor) {
      if (valor === "") return "Escribe tu correo electrónico.";
      if (valor.length > 100) return "El correo no puede superar los 100 caracteres.";
      if (!regexCorreo.test(valor)) return "Escribe un correo válido, por ejemplo: nombre@correo.com";
      return "";
    },
    asunto: function (valor) {
      if (valor === "") return "Escribe el asunto del mensaje.";
      if (valor.length < 5) return "El asunto debe tener al menos 5 caracteres.";
      if (valor.length > 100) return "El asunto no puede superar los 100 caracteres.";
      return "";
    },
    mensaje: function (valor) {
      if (valor === "") return "Escribe tu mensaje.";
      if (valor.length < 20) {
        return "El mensaje debe tener al menos 20 caracteres (llevas " + valor.length + ").";
      }
      if (valor.length > 1000) return "El mensaje no puede superar los 1000 caracteres.";
      return "";
    }
  };

  // Valida un campo, muestra su error y devuelve true si es válido
  function validarCampo(nombreCampo) {
    const campo = campos[nombreCampo];
    const error = document.getElementById("error-" + nombreCampo);
    const mensajeError = validadores[nombreCampo](campo.value.trim());

    error.textContent = mensajeError;

    if (mensajeError) {
      campo.setAttribute("aria-invalid", "true");
      return false;
    }

    campo.removeAttribute("aria-invalid");
    return true;
  }

  // Validación en vivo: al salir del campo y al corregir un error
  Object.keys(campos).forEach(function (nombreCampo) {
    const campo = campos[nombreCampo];

    campo.addEventListener("blur", function () {
      if (campo.value.trim() !== "") {
        validarCampo(nombreCampo);
      }
    });

    campo.addEventListener("input", function () {
      if (campo.getAttribute("aria-invalid") === "true") {
        validarCampo(nombreCampo);
      }
      // Si escribe de nuevo, se oculta la confirmación anterior
      if (confirmacion) {
        confirmacion.hidden = true;
      }
    });
  });

  // Envío del formulario
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let primerInvalido = null;

    Object.keys(campos).forEach(function (nombreCampo) {
      const valido = validarCampo(nombreCampo);
      if (!valido && !primerInvalido) {
        primerInvalido = campos[nombreCampo];
      }
    });

    // Si hay errores, el foco va al primer campo con error
    if (primerInvalido) {
      primerInvalido.focus();
      return;
    }

    simularEnvio();
  });

  // Envío simulado: no se guarda ni se envía nada
  function simularEnvio() {
    const boton = document.getElementById("boton-enviar");
    const textoOriginal = boton.textContent;

    boton.disabled = true;
    boton.textContent = "Enviando...";

    setTimeout(function () {
      formulario.reset();

      Object.keys(campos).forEach(function (nombreCampo) {
        campos[nombreCampo].removeAttribute("aria-invalid");
        document.getElementById("error-" + nombreCampo).textContent = "";
      });

      boton.disabled = false;
      boton.textContent = textoOriginal;

      if (confirmacion) {
        confirmacion.hidden = false;
        confirmacion.focus();
      }
    }, 1000);
  }
}