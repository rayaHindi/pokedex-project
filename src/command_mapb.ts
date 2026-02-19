import type {State} from "./state.js";

export async function commandMapb(state:State){
if (state.prevLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }
const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

  for (const location of data.results) {
    console.log(location.name);
  }

  state.prevLocationsURL = data.previous;
  state.nextLocationsURL = data.next;

}
