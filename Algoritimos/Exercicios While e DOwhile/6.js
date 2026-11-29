/*
Exercício 6 - Números múltiplos

Objetivo: mostrar os múltiplos de 5 entre 5 e 100.

Os múltiplos são encontrados somando 5 ao número anterior.
*/

// Começa pelo primeiro múltiplo de 5.
let multiplos = 5;

// Repete até chegar ao número 100.
while (multiplos <= 100) {
    // Mostra o múltiplo atual.
    console.log(multiplos);

    // Avança para o próximo múltiplo de 5.
    multiplos += 5;
}