function encontrarMenor(num1, num2, num3) {
  var menor = num1;
  if (num2 < menor) {
    menor = num2;
  }
  if (num3 < menor) {
    menor = num3;
  }
  alert("O menor número é: " + menor);
}

var numero1 = prompt("Digite o primeiro número:");
var numero2 = prompt("Digite o segundo número:");
var numero3 = prompt("Digite o terceiro número:");

encontrarMenor(Number(numero1), Number(numero2), Number(numero3));