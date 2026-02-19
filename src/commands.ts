import {commandExit} from "./command_exit.js"
import {commandHelp} from "./command_help.js"
import {commandMap} from "./command_map.js"
import {commandMapb} from "./command_mapb.js"
import {commandExplore} from "./command_explore.js"
import {commandCatch} from "./command_catch.js"
import {commandInspect} from "./command_inspect.js"
import {commandPokedex} from "./command_pokedex.js"
import type {CLICommand} from "./state.js"

export function getCommands():Record<string, CLICommand>{
return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Helps the user",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "names of 20 location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "it displays the previous 20 locations",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "it displays a list of all the Pokémon in a given area.",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catching Pokemon adds them to the user's Pokedex.",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: " allow players to see details about a Pokemon if they have caught it before.",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description:"prints a list of all the names of the Pokemon the user has caught.",
      callback: commandPokedex,
    },
  };
}
