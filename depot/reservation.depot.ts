import type { Reservation } from "../modele/Reservation.ts";

export interface DepotReservation {
    getAll(): Promise<Reservation[]>;
    creer(reservation: Reservation): Promise<Reservation>;
}
