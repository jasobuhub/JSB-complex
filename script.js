const botonRegistrar = document.querySelector("#registrar-horas");
const textoContador = document.querySelector("#contador-horas");

function registrarhoras(){

   let horaActual = parseInt(textoContador.textContent);
   let horaTotal = horaActual + 1;     
   
   textoContador.textContent = horaTotal;
   alert("¡Hora registrada con éxito!");
}

botonRegistrar.addEventListener("click", registrarhoras);


