import type { State } from "./state.js";
import { ShallowLocations } from "./PokeAPI.js";

export async function commandMap(state: State) {
    let locations: ShallowLocations;
    if (!state.nextLocationsURL) {
        console.log("you're on the first page");
        locations =  await state.pokeAPI.fetchLocations();
    } else {
        locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    }
    state.prevLocationsURL = locations.previous;
    state.nextLocationsURL = locations.next;
    locations.results.forEach(location => console.log(location.name))
}
