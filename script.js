//Esta variable almacena una cadena de texto donde se irán anotando los números y operadores, se utilizará
// para calcular el resultado con la función eval(), que convertirá el texto en una operación matemática.
let operacionActual = "";
let pantalla = document.getElementById("pantalla");
const contenedorBotones = document.getElementById("contenedor-botones");

// Se agrega un evento al contenedor padre, que actúa de forma distinta dependiendo el botón al que se dio click
contenedorBotones.addEventListener("click", (e) => {
    // Esto verifica si se dio click a un botón o a un espacio vacío del contenedor padre.Si no se dio click a un botón, no realiza ninguna acción.
    if (!e.target.closest("button")) return;

    // boton almacenará el elemento que originó el evento
    const boton = e.target;
    const valor = boton.innerText;

    // Se busca en la lista de clases del botón para decidir qué función ejecutar
    if (boton.classList.contains("btn-limpiar")) {
        limpiar();
    }
    else if (boton.classList.contains("btn-resultado")) {
        calcular();
    }
    else if (boton.classList.contains("btn-operacion")) {
        agregarOperacion(valor);
    }
    else {
        // Si no es ninguna de las otras opciones, entonces es un número
        agregarNumero(valor);
    }
});

function agregarNumero(num) {
    //Si el primer número es 0 o se acaba de limpiar la pantalla, se sustituirá el 0 por el valor ingresado
    if (operacionActual === "0") {
        operacionActual = num;
    //Si ya había un número en pantalla
    } else {
        operacionActual += num;
    }
    actualizarPantalla();
}

function agregarOperacion(op) {
    // Prueba si la cadena de texto "operacionActual" ya contiene un operador
    const tieneOperador = /[+\-*/]/.test(operacionActual);

    //Almacena cuál es el último caracter en la cadena de texto
    const ultimoCaracter = operacionActual.slice(-1);

    // Si el último caracter de la cadena de texto es un operador, se sustituye por el nuevo operador
    if (["+", "-", "*", "/"].includes(ultimoCaracter)) {
        operacionActual = operacionActual.slice(0, -1) + op;
    }
    //Si la cadena de texto "operacionActual" ya tiene un operador pero no es el último caracter, significa que el usuario quiere encadenar operaciones
    else if (tieneOperador) {
        calcular();
        //Se muestra el resultado de la primera operación y se almacena la segunda operación
        operacionActual += op;
    }
    //Si "operacionActual" no tiene un operador, se concatenará el operador ingresado a la cadea de texto
    else if (operacionActual !== "") {
        operacionActual += op;
    }
    actualizarPantalla();
}

//Devuelve las variables y pantalla a los valores iniciales.
function limpiar() {
    operacionActual = "";
    pantalla.innerText = "0";
}

function calcular() {
    try {
        //Si hay una operación almacenada, se calculará con la función eval(), se actualizará la pantalla y el texto almacenado en operacionActual.
        if (operacionActual !== "") {
            let resultado = eval(operacionActual);
            //Si la operación incluye una división entre 0, se mostrará un error y se ejecutará el bloque catch.
            if (!isFinite(resultado)) {
                throw new Error("División entre cero");
            }
            pantalla.innerText = resultado;
            operacionActual = resultado.toString();
        }
    //Si operacionActual no contiene una operación válida, mostrará un error.
    } catch (error) {
        pantalla.innerText = "Error";
        operacionActual = "";
    }
}

function actualizarPantalla() {
    pantalla.innerText = operacionActual || "0";
}
