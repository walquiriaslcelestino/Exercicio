const readline = require("readline-sync");

// Entrada de dados
let salarioAnual = parseFloat(readline.question("Digite o salario anual do funcionario: "))
let tempoServico = parseInt(readline.question("Digite o tempo de servico em anos: "))
let desempenho = parseInt(readline.question("Digite a pontuacao de desempenho (1 a 10): "))

// Cálculo do bônus base pelo tempo de serviço
let bonusBase = 0

if (tempoServico <= 2) {
  bonusBase = salarioAnual * 0.05
} else if (tempoServico <= 5) {
  bonusBase = salarioAnual * 0.10
} else {
  bonusBase = salarioAnual * 0.15
}

// Ajuste do bônus pela pontuação de desempenho
let bonusFinal = bonusBase;

if (desempenho >= 5 && desempenho <= 7) {
  bonusFinal = bonusBase * 1.20 // +20%
} else if (desempenho >= 8 && desempenho <= 10) {
  bonusFinal = bonusBase * 1.50 // +50%
}

// Saída
console.log("\n=== Resultado ===");
console.log(`Salario Anual: R$ ${salarioAnual.toFixed(2)}`)
console.log(`Tempo de Servico: ${tempoServico} anos`)
console.log(`Pontuacao de Desempenho: ${desempenho}`)
console.log(`Bonus a receber: R$ ${bonusFinal.toFixed(2)}`)