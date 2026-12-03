/*
Exercício 4 - Tabuada

Objetivo: mostrar a tabuada do número 7, do multiplicador 1 ao 10.

O while varia o multiplicador e a expressão dentro do console
calcula o resultado da multiplicação em cada repetição.
*/

let m = 1;

for (let i = 7; m <= 10; m++) {
    console.log(`${i} x ${m} = ${i * m}`);
}