function encontrarMaior(num1, num2) {
  let maior = num1;
  if (num2 > maior) {
    maior = num2;
  }
  alert("O maior número é: " + maior);
}

let numero1 = prompt("Digite o primeiro número:");
let numero2 = prompt("Digite o segundo número:");

encontrarMaior(Number(numero1), Number(numero2));