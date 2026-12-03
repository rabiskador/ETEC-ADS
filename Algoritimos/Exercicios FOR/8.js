/*
Exercício 8 - Identificação de números

Objetivo: percorrer os números de 1 até 50 e descobrir:
- quantos são pares;
- quantos são ímpares;
- qual é a soma dos pares.

O operador % calcula o resto da divisão.
Um número é par quando dividido por 2 deixa resto zero.
*/

let pares = 0;
let soma = 0;
let impares = 0;

for (let contador = 1; contador <= 50; contador ++) {
     if (contador % 2 == 0) {
        pares++;
        soma += contador;
    } else {
        // Caso tenha resto diferente de zero, o número é ímpar.
        impares++;
    }
}
console.log("Quantidade de pares: " + pares);
console.log("Quantidade de ímpares: " + impares);
console.log("Soma dos pares: " + soma)