const input = document.getElementById("pokemon")
const button = document.getElementById("btn-pesquisa")
const card = document.getElementById("card")
const mensagem = document.getElementById("mensagem")
const sprite = document.getElementById("pokemon-sprite")
const nome = document.getElementById("pokemon-nome")
const id = document.getElementById("pokemon-id")
const altura = document.getElementById("pokemon-altura")
const peso = document.getElementById("pokemon-peso")

async function pesquisa() {
    const termo = input.value
    try {

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${termo}`)

        const data = await response.json()
        id.textContent = data.id
        nome.textContent = data.name
        altura.textContent = data.height
        peso.textContent = data.weight
        sprite.src = data.sprites.front_default
    } catch (error) {
        mensagem.textContent = "Pokémon não encontrado"
        mensagem.style.color = "white"
    }
}

button.addEventListener("click", pesquisa)