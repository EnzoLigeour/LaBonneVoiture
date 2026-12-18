import {Vehicule} from "./Vehicule.ts";

export class Citadine extends Vehicule {
    constructor(tarifJournalier: number, disponible: boolean) {
        super(tarifJournalier, disponible);
    }

    static creer(tarifJournalier: number, disponible: boolean): Citadine {
        return new Citadine(tarifJournalier, disponible);
    }
}