class Pokemon {
    constructor(name, moves, picture){
        this.name = name;
        this.moves = moves;
        this.picture = picture;
    }
}

let counter = 1;
let currentPokemon;

async function getPokemon(id) {
    let userInput = document.getElementById('pokemon-search').value;

fetch('https://pokeapi.co/api/v2/pokemon/' + userInput)
    .then(response => response.json())
    .then(data => {
        const pokemon = new Pokemon(data.name, data.moves, data.sprites.front_default);
        document.getElementById('pokemon-stage-name').textContent = "Current Pokemon: " + pokemon.name;
        currentPokemon = pokemon;
        document.getElementById('pokemon-stage-image').src = pokemon.picture;

    
     populateMoveSelect('move1', pokemon.moves);
     populateMoveSelect('move2', pokemon.moves);
     populateMoveSelect('move3', pokemon.moves);
     populateMoveSelect('move4', pokemon.moves);
    })
    .catch(error => console.error('Error fetching data:', error));
    
    

}


function addPokemontoTeam(currentPokemon){
    const teamSection = document.getElementById('team-members');
    const pokemonDiv = document.createElement('div');
    pokemonDiv.classList.add('pokemon-card');

    const pokemonImage = document.createElement('img');
    pokemonImage.src = currentPokemon.picture;
    pokemonDiv.appendChild(pokemonImage);

    const movesList = document.createElement('ul');
    ['move1', 'move2', 'move3', 'move4'].forEach(id => {
        const moveItem = document.createElement('li');
        moveItem.textContent = document.getElementById(id).value;
        movesList.appendChild(moveItem);
    });
    pokemonDiv.appendChild(movesList);

    teamSection.appendChild(pokemonDiv);
}

function populateMoveSelect(selectId, moves) {
    const select = document.getElementById(selectId);
    select.innerHTML = '';
    moves.forEach(moveObj => {
        const option = document.createElement('option');
        option.value = moveObj.move.name;
        option.textContent = moveObj.move.name;
        select.appendChild(option);
    });
}