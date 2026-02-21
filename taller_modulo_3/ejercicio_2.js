const prompt = require('prompt-sync')();
const count = prompt("Quieres contar hasta 20? (si/no): ");
if (count === "si") {
  for (let i = 1; i <= 20; i++) {
    console.log(i);
  }
} else {
  console.log("¡Está bien! No contaré hasta 20.");
}