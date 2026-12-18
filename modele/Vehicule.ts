import type { Periode } from "./Periode.ts";

export class Vehicule {
    #tarifJournalier: number;
    #disponible: boolean;

    constructor(tarifJournalier: number, disponible: boolean) {
        this.#tarifJournalier = tarifJournalier;
        this.#disponible = disponible;
    }

    static creer(tarifJournalier: number, disponible: boolean): Vehicule {
        return new Vehicule(tarifJournalier, disponible);
    }

    estDisponible(periode: Periode): true | string {
        if(this.#disponible) {
            return true;
        } else {
            return 'Le véhicule n\'est pas disponible';
        }
    }

    getTarifJournalier(): number {
        return this.#tarifJournalier;
    }

    getDisponible(): boolean {
        return this.#disponible;
    }
}
