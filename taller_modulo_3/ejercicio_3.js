const prompt = require('prompt-sync')();
const number = prompt("Qué tabla de multiplicar quieres ver? ");
if (number > 0) {
  console.log(`Tabla de multiplicar del ${number}:`);
    for (let i = 1; i <= 20; i++) {
      console.log(`${number} x ${i} = ${number * i}`);
    }
} else {
  console.log("Ingrese un número positivo para ver su tabla de multiplicar.");
}