import { createInterface, type Interface } from "node:readline";
import {getCommands} from "./commands.js";
import {PokeAPI} from "./pokeapi.js";
import type {Pokemon} from "./pokeapi.js"

export type State ={
rl: Interface;
commands: Record<string, CLICommand>;
pokeAPI:PokeAPI;
nextLocationsURL:string|null;
prevLocationsURL:string|null;
pokedex: Record<string, Pokemon>;
}

export type CLICommand ={
name:string;
description:string;
callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState():State{
    const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

	
const commands =getCommands();
const pokeAPI= new PokeAPI();
const nextLocationsURL= null;
const prevLocationsURL=null;
const pokedex: Record<string, Pokemon> = {};
return {
  rl,
  commands,
  pokeAPI,
  nextLocationsURL,
  prevLocationsURL,
  pokedex,
};
    }
