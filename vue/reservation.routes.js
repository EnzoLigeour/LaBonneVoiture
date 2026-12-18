import { Router } from 'express';

export function routeurReservation(reservationControleur){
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
        reponse.json(versJson(await reservationControleur.annulerReservation(requete.body)));
    });
}