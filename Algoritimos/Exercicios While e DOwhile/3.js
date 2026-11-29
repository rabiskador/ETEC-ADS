/*
Exercício 3 - Números pares

Objetivo: mostrar os números pares de 2 até 20.

Começamos pelo 2 e aumentamos de 2 em 2.
Assim, pulamos todos os números ímpares.
*/

// Variável que representa o próximo número par.
let par = 2;

// Repete enquanto o número par atual for menor ou igual a 20.
while (par <= 20) {
    // Mostra o número par atual.
    console.log(par);

    // Soma 2 para ir diretamente ao próximo número par.
    par += 2;
}
