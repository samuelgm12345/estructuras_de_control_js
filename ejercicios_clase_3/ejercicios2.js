const prompt = require("prompt-sync")();
const age = prompt("¿Cuál es tu edad?");
if (age >= 18) {
  console.log("Puedes entrar a la fiesta");
    return;
}
if (age < 18) {
  console.log("No puedes entrar a la fiesta");
}
