/*
Exercício 9 - Simulação de caixa eletrônico

Objetivo: tentar realizar uma lista de saques em uma conta.

O programa começa com R$ 1000 de saldo e verifica um saque por vez.
Um saque só é autorizado quando o saldo disponível é suficiente.
*/

let saldo = 1000;
let saques = [100, 200, 150, 300, 400];

let autorizados = 0;
let recusados = 0;

for (let contador = 0; contador < saques.length; contador++) {
  if (saldo >= saques[contador]) {
    saldo -= saques[contador];
    autorizados++;
    console.log("Saque autorizado!");
  } else {
    recusados++;
    console.log("Saque não autorizado!");
  }
}

console.log("Saldo restante: R$ " + saldo);   
console.log("Saques autorizados: " + autorizados); 
console.log("Saques recusados: " + recusados);    
