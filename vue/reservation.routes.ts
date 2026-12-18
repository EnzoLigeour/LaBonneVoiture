import { Router } from 'express';
import type { ReservationControleur } from '../controleur/reservation.controleur.ts';
import type { Reservation } from '../modele/Reservation.ts';

export function routeurReservation(reservationControleur: ReservationControleur){
    const routeur = Router();

    routeur.get('/', async (_requete, reponse) => {
        const reservations = await reservationControleur.listerReservations();
        reponse.json(reservations.map(versJson));
    });

    routeur.post('/', async (requete, reponse) => {
        const reservation = await reservationControleur.creerReservation(requete.body);
        reponse.status(201).json(versJson(reservation));
    });

    routeur.post('/:id/annulation', async (requete, reponse) => {
        reponse.json(versJson(await reservationControleur.annulerReservation(requete.params.id)));
    });

    return routeur;
}

// TODO : versJson n'était défini nulle part. À écrire quand Reservation
// exposera ses données (tous ses champs sont privés pour l'instant).
function versJson(reservation: Reservation): unknown {
    throw new Error('versJson : non implémenté');
}
