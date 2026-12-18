import type { Client } from "./Client.ts";
import type { Periode } from "./Periode.ts";
import { statuts, transitionValide, type Statut } from "./Statuts.ts";
import type { Vehicule } from "./Vehicule.ts";

export class Reservation{
    #client: Client;
    #vehicule: Vehicule;
    #periode: Periode;
    #statut: Statut;
    #montant: number | null;



    constructor(client: Client, vehicule: Vehicule, periode: Periode) {
        this.#client = client;
        this.#vehicule = vehicule;
        this.#periode = periode;
        this.#statut = statuts.A_VENIR;
        this.#montant = null;
    }

    montantTotal(): number {
        const tarifJournalier = this.#vehicule.getTarifJournalier();
        const nombreDeJours = this.#periode.length;
        return tarifJournalier * nombreDeJours;
    }

    static creer(client: Client, vehicule: Vehicule, periode: Periode): Reservation {
        const reservation = new Reservation(client, vehicule, periode);
        reservation.#montant = reservation.montantTotal();
        return reservation;
    }

    annuler(): void {
        if(transitionValide(this.#statut, statuts.ANNULEE)) {
            this.#statut = statuts.ANNULEE;
        }
    }
}
