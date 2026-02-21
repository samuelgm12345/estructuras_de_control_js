const prompt = require('prompt-sync')();
const number = prompt("Ingrese un número: ");
if (number > 0) {
  console.log("El número es positivo");
} else if (number < 0) {
  console.log("El número es negativo");
} else {
  console.log("El número es cero");
}