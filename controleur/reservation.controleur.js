import { Reservation } from "../modele/Reservation";

export class reservationControleur{

    constructor(depotReservation) {
        this.depotReservation = depotReservation;
    }

    listerReservations() {
        return this.depotReservation.getAll();
    }

    creerReservation(donnees) {
        const reservation = Reservation.creer(donnees ?? {});
        return this.depotReservation.creer(reservation);
    }

    annulerReservation(){
        
    }
}