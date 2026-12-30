import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { CLICommand } from "./state.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp
    },
    map: {
      name: "map",
      description: "Displays the names of next 20 location areas in the Pokemon world",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Displays the names of previous 20 location areas in the Pokemon world",
      callback: commandMapb
    },
    explore: {
      name: "explore",
      description: "list all the pokemons in the given area",
      callback: commandExplore
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Attempt to catch a pokemon",
      callback: commandCatch,
      },
      inspect: {
        name: "inspect <pokemon_name>",
        description: "View details about a caught pokemon",
        callback: commandInspect,
      },
      pokedex: {
        name: "pokedex",
        description: "See all the pokemon you've caught",
        callback: commandPokedex,
      },
  };
}
