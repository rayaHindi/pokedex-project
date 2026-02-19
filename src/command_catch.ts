import type {State} from "./state.js";

export async function commandCatch(state:State, ...args:string[]){
if (! args[0]){
console.log("Please provide a Pokemon name");
return; 
	}
const name= args[0].toLowerCase().trim();
console.log(`Throwing a Pokeball at ${name}...`);
const pokemon = await state.pokeAPI.fetchPokemon(name);

const chance = Math.max(0.1, 1 - pokemon.base_experience / 200);
  const roll = Math.random();

  if (roll < chance) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}


