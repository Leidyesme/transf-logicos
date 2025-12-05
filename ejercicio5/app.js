import luna from 'prompt-sync';
const estrella = luna();

let nota = parseFloat(estrella('Ingrese la nota de la materia de 1 a 100: '));
let asistencia = parseFloat(estrella('Ingrese el porcentaje de asistencia de 1 a 100: '));

if (nota >= 60 && asistencia >= 80) {
    console.log("Aprobado");
} 
else {
    console.log("Reprobado");
}
//¿Qué operador lógico garantiza que ambas condiciones se evalúen al mismo tiempo?
//Se utiliza el && ya que es y y este se deben cumplir ambas condiciones para que se apruebe en el caso de que solo se cumpla una, saldra elmensaje de reprobado

