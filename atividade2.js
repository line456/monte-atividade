
function verificarParOuImpar(numero) {
  if (numero % 2 === 0) {
    alert("O número " + numero + " é par.");
  } else {
    alert("O número " + numero + " é ímpar.");
  }
}
let numero = Number("Digite um número:");
verificarParOuImpar(numero)