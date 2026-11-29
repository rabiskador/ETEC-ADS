# 🐾 Pokédex

Projeto desenvolvido utilizando **HTML, CSS e JavaScript**, com o objetivo de criar uma Pokédex capaz de consultar informações dos Pokémon por meio de uma API externa.

## 🚀 Funcionalidades

- Consulta de dados dos Pokémon através da PokéAPI.
- Exibição do ID do Pokémon.
- Exibição do nome.
- Exibição da altura.
- Exibição do peso.
- Exibição da imagem (sprite) do Pokémon.

## 🛠️ Tecnologias utilizadas

- **HTML5:** estruturação da aplicação.
- **CSS3:** estilização e organização visual da interface.
- **JavaScript:** lógica da aplicação, manipulação do DOM e requisições à API.

## 🌐 API utilizada

O projeto utiliza a [PokéAPI](https://pokeapi.co/api/v2/pokemon/) para obter os dados dos Pokémon.

A aplicação realiza uma requisição à API e utiliza as informações retornadas para atualizar os elementos da página.

### Dados obtidos da API

| Propriedade | Informação |
|---|---|
| `data.id` | ID do Pokémon |
| `data.name` | Nome |
| `data.height` | Altura |
| `data.weight` | Peso |
| `data.sprites.front_default` | Imagem frontal |

## 💻 Exemplo de utilização dos dados

```javascript
id.textContent = data.id
nome.textContent = data.name
altura.textContent = data.height
peso.textContent = data.weight
sprite.src = data.sprites.front_default
```

## 📚 Objetivo do projeto

Este projeto foi desenvolvido como atividade de estudo do curso Técnico em Análise e Desenvolvimento de Sistemas (ADS), com foco na prática de desenvolvimento web, consumo de APIs e manipulação de elementos HTML utilizando JavaScript.

## 👨‍💻 Autor

Desenvolvido como parte dos estudos de Programação Web.

## 📸 Demonstração do projeto

Confira abaixo o resultado visual da aplicação:

![Demonstração da Pokédex](./assets/pokedex.png)