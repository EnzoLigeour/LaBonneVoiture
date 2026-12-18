import { statuts, transitionValide } from "./Statuts.js";

export class Reservation{
    #client;
    #vehicule;
    #periode;
    #statut;
    #montant;



    constructor(client, vehicule, periode) {
        this.#client = client;
        this.#vehicule = vehicule;
        this.#periode = periode;
        this.#statut = statuts.A_VENIR;
        this.#montant = null;
    }

    montantTotal() {
        const tarifJournalier = this.#vehicule.getTarifJournalier();
        const nombreDeJours = this.#periode.length;
        return tarifJournalier * nombreDeJours;
    }

    creer(client, vehicule, periode) {
        return new Reservation(client, vehicule, periode, statuts.A_VENIR, this.montantTotal());
    }

    annuler() {
        if(transitionValide(this.#statut, statuts.ANNULEE)) {
            this.#statut = statuts.ANNULEE;
        }
    }
}