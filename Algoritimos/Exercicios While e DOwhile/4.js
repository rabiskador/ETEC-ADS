/*
Exercício 4 - Tabuada

Objetivo: mostrar a tabuada do número 7, do multiplicador 1 ao 10.

O while varia o multiplicador e a expressão dentro do console
calcula o resultado da multiplicação em cada repetição.
*/

// Número que aparecerá na tabuada.
let numero = 7;

// Controla por qual número o 7 será multiplicado.
let multiplicador = 1;

// Repete até chegar à multiplicação por 10.
while (multiplicador <= 10) {
    // Monta o texto e calcula o resultado da multiplicação.
    console.log(`${numero} x ${multiplicador} = ${numero * multiplicador}`);

    // Passa para a próxima posição da tabuada.
    multiplicador++;
}