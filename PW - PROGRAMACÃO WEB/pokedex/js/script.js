const input = document.getElementById("pokemon")
const button = document.getElementById("btn-pesquisa")
const card = document.getElementById("card")
const mensagem = document.getElementById("mensagem")
const sprite = document.getElementById("pokemon-sprite")
const nome = document.getElementById("pokemon-nome")
const id = document.getElementById("pokemon-id")
const tipo = document.getElementById("pokemon-tipo")
const altura = document.getElementById("pokemon-altura")
const peso = document.getElementById("pokemon-peso")

async function pesquisa() {
    const termo = input.value
    alert(termo)

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${termo}`)

    const data = await response.json()
}

button.addEventListener("click", pesquisa)