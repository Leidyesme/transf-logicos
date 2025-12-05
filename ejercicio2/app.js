import luna from 'prompt-sync';
const estrella = luna();

let edad = parseInt(estrella("Por favor ingrese su edad: "));
let est = estrella("Ud es estudiante?:  ");

//Declaramos la variable de precio para asignarle el valor una vez se le alla preguntado la edad al cliente
let precio;

//Utilizamos if y else if para definir el valor de se le asignara a la variable dependiendo de la edad del cliente
if (edad <12){
    precio = 5000;
}
else if (edad >=12 && edad <=18){
    precio = 8000;
}
else if  (edad >18){
    precio = 10000;
}

//Ahora utilizarenos otro if y else para si es estudiante o no y realizar el descuento
if (est==="si"){
    precio = precio - (precio * 0.20);
    console.log(`El precio de la entrada con el descuento aplicado es de: ${precio} pesos`);
}
else {
    console.log(`El precio de la entrada es de: ${precio} pesos`);
}

//¿Qué estructura condicional usarías para resolver este caso: if-else if-else o switch? ¿Por qué?
//utilice un if else if y else para determinar la edad del cliente y por ende el valor base a pagar al finalizar  utilizamos el if para determinar si es estudiante y aplicar el descuento y el else para imprimir el valor normal de la entrada
