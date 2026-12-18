import type { Periode } from "./Periode.ts";

export abstract class Vehicule {
    #tarifJournalier: number;
    #disponible: boolean;

    constructor(tarifJournalier: number, disponible: boolean) {
        this.#tarifJournalier = tarifJournalier;
        this.#disponible = disponible;
    }

    static creer(tarifJournalier: number, disponible: boolean): Vehicule {
        throw new Error('Méthode abstraite, doit être implémentée dans les classes dérivées');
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
