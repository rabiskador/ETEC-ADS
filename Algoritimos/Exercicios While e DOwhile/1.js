/*
Exercício 1 - Contagem crescente

Objetivo: mostrar os números de 1 até 10 no console.

O while funciona como uma repetição:
- enquanto a condição for verdadeira, o código dentro dele será executado;
- o contador começa em 1;
- a condição permite repetir até o contador chegar a 10;
- a variável é aumentada em 1 a cada passagem.
*/

// Guarda o número atual da contagem. Aqui começa pelo número 1.
let contador = 1;

// Repete enquanto o contador for menor ou igual a 10.
while (contador <= 10) {
    // Escreve o número atual no console.
    console.log(contador);

    // Incremento: aumenta o contador em 1.
    // Sem esta linha, o contador nunca mudaria e o programa ficaria em repetição infinita.
    contador++;
}