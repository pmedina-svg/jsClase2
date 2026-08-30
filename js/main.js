//VARIABLES


//CAPTURA DATOS
const nombre = prompt("Bienvenido al ejercicio de la clase 2 de js. ¿Cuál es tu nombre?");
console.log(nombre);
alert("Hola " + nombre);


//INICIO DEL JUEGO
let continuar = true;
while(continuar) {
    let confirmacion = prompt("Quieres jugar un juego? responde (si/no)");
    if(confirmacion =="no"){
        continuar = false
        alert("no te preocupes " + nombre + " será en una próxima vez");
    }
}

//BUCLE

//CONDICIONAL

//RESULTADO