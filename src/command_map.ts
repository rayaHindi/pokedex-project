import type {State} from "./state.js";

export async function commandMap(state:State){
const url = state.nextLocationsURL ?? undefined;
const data = await state.pokeAPI.fetchLocations(url);
for (const location of data.results){
console.log(location.name);}
state.prevLocationsURL= data.previous;
state.nextLocationsURL=data.next;
}
