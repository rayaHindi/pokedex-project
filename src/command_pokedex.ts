import type {State} from "./state.js";

export async function commandPokedex(state:State){
  console.log("Your Pokedex:");

  const names = Object.keys(state.pokedex);

  if (names.length === 0) {
    console.log(" (empty)");
    return;
  }

  for (let i = 0; i < names.length; i++) {
    console.log(` - ${names[i]}`);
  }
}
