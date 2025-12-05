import luna from 'prompt-sync';
const estrella = luna();

let menu = parseInt(estrella("Ingrese un número para elegir su opcion del menu del cajero automatico: \n 1. Consultar saldo \n 2. Retirar dinero \n 3. Depositar dinero \n 4. Salir \n"));

switch (menu) {
    case 1:
        console.log("Su saldo es de $1,000,000");
        break;
    case 2:
        let retirar = parseFloat(estrella("Ingrese la cantidad que desea retirar: "));
        console.log(`Ha retirado $${retirar}. Su nuevo saldo es de $${1000000 - retirar}`);
        break;
    case 3:
        let depositar = parseFloat(estrella("Ingrese la cantidad que desea depositar: "));
        console.log(`Ha depositado $${depositar}. Su nuevo saldo es de $${1000000 + depositar}`);
        break;
    case 4:
        console.log("Gracias por usar el cajero automático. ¡Hasta luego!");
        break;
    default:
        console.log("Opción no válida. Por favor, ingrese un número del 1 al 4.");
        break;
}
//¿Qué pasaría si el usuario ingresa un número que no está entre 1 y 4?
//En este ejercicio utilizamos swutch case por lo que esta pregunta se resuelve facl ya que esto tiene una opcion de utilizar un default para cuando no se cumple con ninguna de las condiciones descritas anteriormente