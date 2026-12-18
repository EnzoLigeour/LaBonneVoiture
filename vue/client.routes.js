import { Router } from 'express';

export function routeurReservervation(reservationControleur){
    const routeur = Router();

    routeur.get('/', async (_requete, reponse) => {
        const reservations = await reservationControleur.listerReservations();
        reponse.json(reservations.map(versJson));
    });

    routeur.post('/', async (requete, reponse) => {
        const reservation = await reservationControleur.creerReservation(requete.body);
        reponse.status(201).json(versJson(reservation));
    });
}