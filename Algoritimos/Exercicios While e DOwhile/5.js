/*
Exercício 5 - Soma dos números

Objetivo: somar todos os números de 1 até 100.
O resultado esperado é 5050.

A variável soma guarda o total acumulado a cada repetição.
*/

// Controla qual número será somado no momento atual.
let contador = 1;

// Começa em zero, pois ainda não foi somado nenhum número.
let soma = 0;

// Repete até somar o número 100.
while (contador <= 100) {
    // Adiciona o número atual ao total acumulado.
    soma += contador;

    // Avança para o próximo número.
    contador++;
}

// Fora do while, mostra o total final já calculado.
console.log(`A soma dos números é: ${soma}`);