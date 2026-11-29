/*
Exercício 8 - Identificação de números

Objetivo: percorrer os números de 1 até 50 e descobrir:
- quantos são pares;
- quantos são ímpares;
- qual é a soma dos pares.

O operador % calcula o resto da divisão.
Um número é par quando dividido por 2 deixa resto zero.
*/

// Percorre os números de 1 até 50.
let contador = 1;

// Guarda a quantidade de números pares.
let pares = 0;

// Guarda a quantidade de números ímpares.
let impares = 0;

// Acumula somente os números pares.
let soma = 0;

while (contador <= 50) {
    // Se o resto da divisão por 2 for zero, o número é par.
    if (contador % 2 == 0) {
        pares++;
        soma += contador;
    } else {
        // Caso tenha resto diferente de zero, o número é ímpar.
        impares++;
    }

    // Avança para o próximo número.
    contador++;
}

// Exibe os resultados encontrados após percorrer todos os números.
console.log("Quantidade de pares: " + pares);
console.log("Quantidade de ímpares: " + impares);
console.log("Soma dos pares: " + soma);
