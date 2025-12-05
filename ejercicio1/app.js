import luna from 'prompt-sync';
const estrella = luna();

let nom = estrella('¿Cuál es tu nombre? ');
let contra = parseInt(estrella('¿Cuál es tu contraseña? '));

if (nom === 'admin' && contra === 1234){
    console.log('¡Bienvenido administrador!');
}
else 
{
    console.log('Acceso denegado.'); 
}

//¿Qué operador lógico usarías para verificar que se cumplan ambas condiciones?
//Se utiliza el y ya que debe cumplir dos condiciones y solo debe seguir si se cumplen las dos