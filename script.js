
const formulario = document.getElementById("formulario");

let totalRegistros = 0;


formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();


    const cancion      = document.getElementById("cancion").value.trim();
    const artista      = document.getElementById("artista").value.trim();
    const comentario   = document.getElementById("comentario").value.trim();
    const calificacion = document.getElementById("calificacion").value;
    const confirmar    = document.getElementById("confirmar").checked;

    const generoSeleccionado = document.querySelector('input[name="genero"]:checked');

    limpiarErrores();


    let hayError = false;

    if (cancion === "" || cancion.length < 2) {
        mostrarError("cancion");
        hayError = true;
    }

    if (artista === "" || artista.length < 2) {
        mostrarError("artista");
        hayError = true;
    }

    if (comentario === "" || comentario.length < 10) {
        mostrarError("comentario");
        hayError = true;
    }

    if (generoSeleccionado === null) {
        mostrarError("genero");
        hayError = true;
    }

    if (calificacion === "") {
        mostrarError("calificacion");
        hayError = true;
    }

    if (confirmar === false) {
        mostrarError("confirmar");
        hayError = true;
    }


    if (hayError) {
        return;
    }
    agregarFila(cancion, artista, generoSeleccionado.value, calificacion, comentario);


    formulario.reset();
});


document.getElementById("btnLimpiar").addEventListener("click", function() {
    formulario.reset();
    limpiarErrores();
});

function mostrarError(id) {
    // Poner borde rojo al input (si existe con ese id)
    const input = document.getElementById(id);
    if (input) {
        input.classList.add("con-error");
    }


    const mensaje = document.getElementById("error-" + id);
    if (mensaje) {
        mensaje.classList.add("visible");
    }
}



function limpiarErrores() {
    
    const inputs = document.querySelectorAll("input, textarea, select");
    inputs.forEach(function(input) {
        input.classList.remove("con-error");
    });

    const mensajes = document.querySelectorAll(".mensaje-error");
    mensajes.forEach(function(m) {
        m.classList.remove("visible");
    });
}


function agregarFila(cancion, artista, genero, calificacion, comentario) {
    totalRegistros++;

    const cuerpo = document.getElementById("cuerpoTabla");

    const fila = document.createElement("tr");

    fila.innerHTML =
        "<td>" + totalRegistros + "</td>" +
        "<td>" + cancion + "</td>" +
        "<td>" + artista + "</td>" +
        "<td>" + genero + "</td>" +
        "<td>" + calificacion + "</td>" +
        "<td>" + comentario + "</td>";

    cuerpo.appendChild(fila);
}