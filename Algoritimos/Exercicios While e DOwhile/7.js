/*
Exercício 7 - Média de notas

Objetivo: somar 5 notas, calcular a média e verificar a aprovação.
A média é encontrada dividindo a soma das notas pela quantidade de notas.
A média igual ou maior que 7 significa aprovação.
*/

// Cinco notas já definidas no código.
let nota1 = 7;
let nota2 = 8;
let nota3 = 6;
let nota4 = 9;
let nota5 = 10;

// Coloca todas as notas em uma lista.
// Os índices começam em 0, portanto notas[0] é a primeira nota.
let notas = [nota1, nota2, nota3, nota4, nota5];

// Controla o índice atual da lista.
let contador = 0;

// Acumula o valor de todas as notas.
let soma = 0;

// Percorre os índices 0, 1, 2, 3 e 4 da lista.
while (contador < 5) {
    // Soma o valor da posição atual da lista.
    soma += notas[contador];

    // Avança para a próxima posição.
    contador++;
}

// Divide o total pelo número de notas para obter a média.
let media = soma / 5;

console.log("Média: " + media);

// Verifica se a média atingiu o mínimo para aprovação.
if (media >= 7) {
    console.log("Aprovado!");
} else {
    console.log("Reprovado!");
}
