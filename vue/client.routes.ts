import { Router } from 'express';
import type { ClientControleur } from '../controleur/client.controleur.ts';
import type { Client } from '../modele/Client.ts';

export function routeurClient(clientControleur: ClientControleur){
    const routeur = Router();

    routeur.get('/', async (_requete, reponse) => {
        const clients = await clientControleur.listerClients();
        reponse.json(clients.map(versJson));
    });

    routeur.post('/', async (requete, reponse) => {
        const client = await clientControleur.creerClient(requete.body);
        reponse.status(201).json(versJson(client));
    });

    return routeur;
}

// TODO : versJson n'était défini nulle part. À écrire quand Client
// exposera ses données (tous ses champs sont privés pour l'instant).
function versJson(client: Client): unknown {
    throw new Error('versJson : non implémenté');
}
