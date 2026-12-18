import type { DepotClient } from "../depot/client.depot.ts";
import { Client } from "../modele/Client.ts";

export interface DonneesCreationClient {
    nom: string;
    prenom: string;
}

export class ClientControleur{
    private readonly depotClient: DepotClient;

    constructor(depotClient: DepotClient) {
        this.depotClient = depotClient;
    }

    listerClients(): Promise<Client[]> {
        return this.depotClient.getAll();
    }

    creerClient(donnees: DonneesCreationClient): Promise<Client> {
        const client = Client.creer(donnees.nom, donnees.prenom);
        return this.depotClient.creer(client);
    }
}
