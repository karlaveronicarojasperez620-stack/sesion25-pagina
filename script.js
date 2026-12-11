/*====== FORMULARIO DE GUSTOS ===== */
/* document. getElementById debe coinciir con el id del formulario */
const form = document.getElementById("formularioGustos");

/* addEventListener permite detectar acciones
"submit" es el evento que se dispara al enviar el formulario */
form. addEventListener("submit", function(evento) {
    /* preventDefault evita que la página se recargue al enviar el formulario */
    evento.preventDefault();
    /* Buscamos el evento que tiene el id="nombre"
    .value nos permite obtener el valor del input (lo que se escribe
    const nombre = document.getElementById ("nombre"), value;

    /* alert muestra un mensaje en pantalla
    Se muestra el nombre ingresado */ alert ("Gracias por participar, " + nombre + "!"); 
});

