const prompt = require('prompt-sync')();
const password = "9896735723";
let intentos = 3;

while (intentos > 0) {
  const clave = prompt("Ingresa la contraseña: ");

  if (clave === password) {
    console.log("Correcta. Bienvenido");
    break;
  } else {
    intentos--;
    console.log("Incorrecta. Intentos restantes: " + intentos);
  }
}

if (intentos === 0) {
  console.log("Cuenta bloqueada, intenta mas tarde.");
}