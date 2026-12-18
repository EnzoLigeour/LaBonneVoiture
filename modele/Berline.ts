import {Vehicule} from "./Vehicule.ts";

export class Berline extends Vehicule {
    constructor(tarifJournalier: number, disponible: boolean) {
        super(tarifJournalier, disponible);
    }

    static creer(tarifJournalier: number, disponible: boolean): Berline {
        return new Berline(tarifJournalier, disponible);
    }
}