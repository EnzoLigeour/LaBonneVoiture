import type { DepotReservation } from "../depot/reservation.depot.ts";
import type { Client } from "../modele/Client.ts";
import type { Periode } from "../modele/Periode.ts";
import { Reservation } from "../modele/Reservation.ts";
import type { Vehicule } from "../modele/Vehicule.ts";

export interface DonneesCreationReservation {
    client: Client;
    vehicule: Vehicule;
    periode: Periode;
}

export class ReservationControleur{
    private readonly depotReservation: DepotReservation;

    constructor(depotReservation: DepotReservation) {
        this.depotReservation = depotReservation;
    }

    listerReservations(): Promise<Reservation[]> {
        return this.depotReservation.getAll();
    }

    creerReservation(donnees: DonneesCreationReservation): Promise<Reservation> {
        const reservation = Reservation.creer(donnees.client, donnees.vehicule, donnees.periode);
        return this.depotReservation.creer(reservation);
    }

    annulerReservation(id: string): Promise<Reservation> {
        // TODO : retrouver la réservation, appeler annuler() puis l'enregistrer.
        throw new Error('annulerReservation : non implémenté');
    }
}
