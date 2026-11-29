/*
Exercício 9 - Simulação de caixa eletrônico

Objetivo: tentar realizar uma lista de saques em uma conta.

O programa começa com R$ 1000 de saldo e verifica um saque por vez.
Um saque só é autorizado quando o saldo disponível é suficiente.
*/

// Dinheiro que existe inicialmente na conta.
let saldo = 1000;

// Lista de valores que o usuário tenta sacar.
let saques = [100, 200, 150, 300, 400];

// Controla qual saque da lista está sendo analisado.
let contador = 0;

// Guarda a quantidade de saques aprovados.
let autorizados = 0;

// Guarda a quantidade de saques recusados.
let recusados = 0;

// Percorre todos os cinco valores da lista de saques.
while (contador < 5) {
    // Compara o saldo atual com o valor do saque atual.
    if (saldo >= saques[contador]) {
        // Subtrai o valor do saque do saldo disponível.
        saldo -= saques[contador];

        // Conta mais um saque autorizado.
        autorizados++;

        console.log("Saque autorizado!");
    } else {
        // Conta mais um saque recusado quando não existe saldo suficiente.
        recusados++;
        console.log("Saque não autorizado!");
    }

    // Avança para o próximo valor da lista.
    contador++;
}

// Mostra os resultados finais depois de analisar todos os saques.
console.log("Saldo restante: R$ " + saldo);
console.log("Saques autorizados: " + autorizados);
console.log("Saques recusados: " + recusados);