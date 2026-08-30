
//CAPTURA DATOS
const nombre = prompt("Bienvenido al ejercicio de la clase 2 de js. ¿Cuál es tu nombre?");
console.log(nombre);
alert("Hola " + nombre);

//VARIABLES
const ladron = 3;
let intentos = 0;
let encontrado = false;
let confirmacion;


//INICIO DEL JUEGO
do {
    confirmacion = prompt("Quieres jugar un juego? responde (si/no)").toLowerCase();
    console.log(confirmacion);

    if(confirmacion == "si"){

        alert("Han robado una joyería!");
        alert("La policía capturó a 4 sospechosos: Carlos, Diego, Martín y Sebastián");
        alert("Tienes 3 intentos para encontrar al ladrón.");

        //BUCLE
        
        while(intentos < 3 && !encontrado){
            const sospechoso = parseInt(prompt("Escribe el número de quién crees que es el ladrón: \n1. Carlos \n2. Diego \n3. Martín \n4. Sebastián"));
                
            if(sospechoso == ladron){

                encontrado = true;
                alert("Felicidades " + nombre + " encontraste al ladrón");
            }
                
            else{
                intentos++;
                alert("Ups, no es el ladrón. Vuelve a intentarlo");
            }
        }


    }

    else if(confirmacion =="no"){
        alert("no te preocupes " + nombre + " será en una próxima vez");
    }

    else{
        alert("respuesta invalida");
    }

}

while(confirmacion != "si" && confirmacion != "no");



//CONDICIONAL

//RESULTADO