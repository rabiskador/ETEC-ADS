/*
Exercício 7 - Média de notas

Objetivo: somar 5 notas, calcular a média e verificar a aprovação.
A média é encontrada dividindo a soma das notas pela quantidade de notas.
A média igual ou maior que 7 significa aprovação.
*/

let nota1 = 7;
let nota2 = 8;
let nota3 = 6;
let nota4 = 9;
let nota5 = 10;

let notas = [nota1, nota2, nota3, nota4, nota5];
let soma = 0;

for (let contador = 0; contador < notas.length; contador++) {
  soma += notas[contador];
}

let media = soma / notas.length;

console.log("Média: " + media); // Média: 8

if (media >= 7) {
  console.log("Aprovado!");
} else {
  console.log("Reprovado!");
}
