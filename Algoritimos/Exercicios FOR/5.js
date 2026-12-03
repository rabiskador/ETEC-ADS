/*
Exercício 5 - Soma dos números

Objetivo: somar todos os números de 1 até 100.
O resultado esperado é 5050.

A variável soma guarda o total acumulado a cada repetição.
*/

let s = 0;

for (let i = 1; i <= 100; s += i, i++) {
    console.log(`A soma dos números é: ${s}`);
}
