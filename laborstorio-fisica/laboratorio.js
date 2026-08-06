function calcularAceleracion(fuerza, masa) {
    const fuerzaNumerica = Number(fuerza);
    const masaNumerica = Number(masa);

    if (!Number.isFinite(fuerzaNumerica) || !Number.isFinite(masaNumerica)) {
        throw new Error("Ingresa valores numéricos válidos.");
    }

    if (masaNumerica <= 0) {
        throw new Error("La masa debe ser mayor que cero.");
    }

    return fuerzaNumerica / masaNumerica;
}

function formatearAceleracion(valor) {
    const texto = Number(valor).toFixed(3);
    return texto.replace(/\.0+$/, '').replace(/(\.[0-9]*?)0+$/, '$1');
}

function iniciarExperimento(){


let fuerza =
Number(document.getElementById("fuerza").value);


let masa =
Number(document.getElementById("masa").value);



if(masa <=0){

alert("La masa debe ser mayor que cero");
return;

}


// Segunda ley de Newton

let aceleracion;

try {
    aceleracion = calcularAceleracion(fuerza, masa);
} catch (error) {
    alert(error.message);
    return;
}


let resultadoFuerza = document.getElementById("resultadoFuerza");
let resultadoMasa = document.getElementById("resultadoMasa");
let resultadoAceleracion = document.getElementById("resultadoAceleracion");
let resultadoFormula = document.getElementById("formulaAceleracion");
let mensaje = document.getElementById("mensajeExperimento");
let resumen = document.getElementById("resumenProceso");

resultadoFuerza.innerHTML = fuerza;
resultadoMasa.innerHTML = masa;
resultadoAceleracion.innerHTML = formatearAceleracion(aceleracion);
resultadoFormula.innerHTML = `a = ${fuerza} / ${masa} = ${formatearAceleracion(aceleracion)} m/s²`;



let carrito = document.getElementById("carrito");
let pista = document.querySelector(".pista");
let moneda = document.getElementById("moneda");
let marcadorRegla = document.getElementById("marcadorRegla");
let valorMetro = document.getElementById("valorMetro");
let meta = document.getElementById("metaCarrera");


// Movimiento del carro hasta la meta

let posicionInicial = 10;
let posicionFinal = Math.max(posicionInicial + 100, pista.clientWidth - 120);
let distanciaMetros = Math.max(0.1, posicionFinal / 100);

carrito.style.left = posicionInicial + "px";
carrito.style.transform = "scale(1)";
meta.style.opacity = "1";
meta.style.right = "20px";
moneda.style.left = (posicionInicial + 10) + "px";
moneda.style.top = "8px";
moneda.innerHTML = `🪙 <span id="valorMasa">${masa} kg</span>`;

marcadorRegla.style.height = "8%";
valorMetro.textContent = "0.0 m";

let inicioAnimacion = performance.now();
let duracionAnimacion = 1800;

function animarCarro(now){
    let progreso = Math.min(1, (now - inicioAnimacion) / duracionAnimacion);
    let easing = 1 - Math.pow(1 - progreso, 3);
    let posicionActual = posicionInicial + (posicionFinal - posicionInicial) * easing;

    carrito.style.left = posicionActual + "px";
    moneda.style.left = (posicionActual + 10) + "px";

    let distanciaRecorrida = Math.max(0.1, posicionActual / 100);
    let alturaActual = Math.min(100, Math.max(8, distanciaRecorrida * 10));
    marcadorRegla.style.height = alturaActual + "%";
    valorMetro.textContent = `${distanciaRecorrida.toFixed(1)} m`;

    if(progreso < 1){
        requestAnimationFrame(animarCarro);
    } else {
        carrito.style.left = posicionFinal + "px";
        moneda.style.left = (posicionFinal + 10) + "px";
        marcadorRegla.style.height = "100%";
        valorMetro.textContent = `${distanciaMetros.toFixed(1)} m`;

        let explicacion = aceleracion > 4
            ? "La fuerza aplicada fue suficiente para acelerar rápidamente el carro hasta la meta."
            : aceleracion > 2
                ? "El carro avanzó con una aceleración moderada y llegó a la meta con un recorrido equilibrado."
                : "La masa del objeto fue alta, por lo que el carro necesitó más esfuerzo para completar el recorrido.";

        mensaje.innerHTML = `El carro llegó a la meta con aceleración ${formatearAceleracion(aceleracion)} m/s² y recorrió ${distanciaMetros.toFixed(1)} m.`;
        resumen.innerHTML = `<strong>Proceso completado</strong><br>Fuerza: ${fuerza} N<br>Masa: ${masa} kg<br>Aceleración: ${formatearAceleracion(aceleracion)} m/s²<br>Distancia: ${distanciaMetros.toFixed(1)} m<br><br>${explicacion}`;
        carrito.style.transform = "scale(1.08)";
        setTimeout(() => {
            carrito.style.transform = "scale(1)";
        }, 250);
    }
}

requestAnimationFrame(animarCarro);



// Guardar datos

let fila =
`
<tr>
<td>${fuerza} N</td>
<td>${masa} kg</td>
<td>${formatearAceleracion(aceleracion)} m/s²</td>
</tr>
`;


document.getElementById("tabla").innerHTML += fila;


}

function limpiarRegistro(){
    document.getElementById("tabla").innerHTML = "";
    document.getElementById("mensajeExperimento").innerHTML = "Registro borrado. Puedes iniciar un nuevo experimento.";
    reiniciarCarrera();
}

function reiniciarCarrera(){
    document.getElementById("carrito").style.left = "10px";
    document.getElementById("carrito").style.transform = "scale(1)";
    document.getElementById("moneda").style.left = "20px";
    document.getElementById("marcadorRegla").style.height = "0%";
    document.getElementById("valorMetro").textContent = "0.0 m";
    document.getElementById("resumenProceso").innerHTML = "Aquí aparecerá el resumen del recorrido.";
    document.getElementById("mensajeExperimento").innerHTML = "El carro ha sido reiniciado. Puedes iniciar un nuevo experimento.";
}