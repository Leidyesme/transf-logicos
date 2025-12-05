import luna from 'prompt-sync';
const estrella = luna();

let num = parseInt(estrella("Ingrese un número: "));

if (num>0) {
    console.log("El número es positivo");
}
else if (num<0) {
    console.log("El número es negativo");
}
else if (num===0) {
    console.log("El número es cero");
}

if (num%2===0) {
    console.log("El número es par");
}
else {
    console.log("El número es impar");
}
//¿Cómo cambiaría la solución si quieres que, además, se verifique si el número es par o impar?
//En mi caso le agregue al final una segunda condicional de if else para que verifique si es un numero par o impar y me imprima si lo es ono al finalizar
