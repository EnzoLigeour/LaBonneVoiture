export class Client {
    #nom: string;
    #prenom: string;

    constructor(nom: string, prenom: string) {
        this.#nom = nom;
        this.#prenom = prenom;
    }

    static creer(nom: string, prenom: string): Client {
        return new Client(nom, prenom);
    }
}
