import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(5 * 60 * 1000); // 5 minutes
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;

    const cached = this.#cache.get<ShallowLocations>(url);
    if (cached) {
      // console.log("using cache..");
      return cached;
    }

    // console.log("not using cache..");
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch locations: ${res.status} ${res.statusText}`);
    }

    const jsonData = (await res.json()) as ShallowLocations;
    this.#cache.add(url, jsonData);
    return jsonData;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.#cache.get<Location>(url);
    if (cached) {
//       console.log("using cache..");
      return cached;
    }

  //  console.log("not using cache..");
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch location: ${res.status} ${res.statusText}`);
    }

    const jsonData = (await res.json()) as Location;
    this.#cache.add(url, jsonData);
    return jsonData;
  }


 async fetchPokemon(pokemonName: string): Promise<Pokemon>{
 const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
 const cached = this.#cache.get<Pokemon>(url);
 if (cached) {
	return cached;
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch pokemon: ${res.status} ${res.statusText}`);
    }

    const jsonData = (await res.json()) as Pokemon;
    this.#cache.add(url, jsonData);
    return jsonData;
}
}
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type Location = {
  name: string;
  pokemon_encounters: { pokemon: { name: string } }[];
};
export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: {
    type: { name: string };
  }[];
};

