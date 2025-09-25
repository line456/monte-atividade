let pares = "";

for (let i = 1; i <= 10; i++) {
 let numero = Number(prompt("Digite o " + i + "º número:"));
  if (numero % 2 === 0) {
    pares += numero + " ";
  }
}

alert("Números pares digitados: " + pares);