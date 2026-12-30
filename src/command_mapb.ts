import type { State } from "./state.js";
import { PokeAPI, ShallowLocations } from "./PokeAPI.js";

export async function commandMapb(state: State) {
    let locations: ShallowLocations;
    if (!state.prevLocationsURL) {
        console.log("there is no previous page!");
        return;
    } else {
        locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    }
    state.prevLocationsURL = locations.previous;
    state.nextLocationsURL = locations.next;
    locations.results.forEach(location => console.log(location.name))
}
