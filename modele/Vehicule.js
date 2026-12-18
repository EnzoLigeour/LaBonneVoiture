export class Vehicule {
    #tarifJournalier;
    #disponible;

    constructor(tarifJournalier, disponible) {
        this.#tarifJournalier = tarifJournalier;
        this.#disponible = disponible;
    }

    creer(tarifJournalier, disponible) {
        return new Vehicule(tarifJournalier, disponible);
    }

    estDisponible(periode){
        if(this.#disponible) {
            return true;
        } else {
            return 'Le véhicule n\'est pas disponible';
        }
    }

    getTarifJournalier() {
        return this.#tarifJournalier;
    }

    getDisponible() {
        return this.#disponible;
    }
}