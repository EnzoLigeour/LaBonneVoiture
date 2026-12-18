import {Vehicule} from "./Vehicule.ts";

export class Utilitaire extends Vehicule {
    constructor(tarifJournalier: number, disponible: boolean) {
        super(tarifJournalier, disponible);
    }

    static creer(tarifJournalier: number, disponible: boolean): Utilitaire {
        return new Utilitaire(tarifJournalier, disponible);
    }
}