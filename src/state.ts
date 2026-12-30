import { createInterface, type Interface } from "readline";
import { stdin, stdout } from 'node:process';
import { getCommands } from "./commands.js";
import { PokeAPI } from "./PokeAPI.js";
import { Pokemon } from "./PokeAPI.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
    caughtPokemon: Record<string, Pokemon>;
}

export function initState(cacheInerval: number): State {
    return {
        readline: createInterface({
            input: stdin,
            output: stdout,
            prompt: "Pokedex > "
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(cacheInerval),
        caughtPokemon: {}
    };
}
