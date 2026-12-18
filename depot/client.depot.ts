import type { Client } from "../modele/Client.ts";

export interface DepotClient {
    getAll(): Promise<Client[]>;
    creer(client: Client): Promise<Client>;
}
