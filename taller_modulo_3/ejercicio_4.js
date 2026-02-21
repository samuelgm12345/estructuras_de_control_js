const prompt = require('prompt-sync')();
const number = prompt("Cuenta Numeros Pares hasta el número que elijas: ");
if (number > 0) {
  console.log(`Números pares hasta el ${number}:`);
    for (let i = 0; i <= number; i += 2) {
      console.log(i);
    }
}

