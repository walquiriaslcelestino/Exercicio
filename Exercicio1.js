const readline = require("readline-sync");

// Taxas de câmbio fictícias
const taxas = {
  USD: 0.19,
  EUR: 0.18,
  CAD: 0.25,
  GBP: 0.15
};

// Pergunta o valor em Reais
let valorReais = parseFloat(readline.question("Digite o valor em Reais (R$): "));

// Pergunta a moeda de destino
console.log("Escolha a moeda de destino:");
console.log("USD - Dólar Americano");
console.log("EUR - Euro");
console.log("CAD - Dólar Canadense");
console.log("GBP - Libra Esterlina");

let moeda = readline.question("Digite o código da moeda (USD/EUR/CAD/GBP): ").toUpperCase();

// Verifica se a moeda existe nas taxas
if (taxas[moeda]) {
  let convertido = valorReais * taxas[moeda];
  console.log(`\nR$${valorReais.toFixed(2)} equivalem a ${convertido.toFixed(2)} ${moeda}`);
} else {
  console.log("Moeda inválida! Escolha entre USD, EUR, CAD ou GBP.");
}