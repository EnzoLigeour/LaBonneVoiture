import { Client } from "../modele/Client";

export class clientControleur{

    constructor(depotClient) {
        this.depotClient = depotClient;
    }

    listerClients() {
        return this.depotClient.getAll();
    }

    creerClient(donnees) {
        const client = Client.creer(donnees ?? {});
        return this.depotClient.creer(client);
    }
}