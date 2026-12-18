export class Client {
    #nom;
    #prenom;

    constructor(nom, prenom) {
        this.#nom = nom;
        this.#prenom = prenom;
    }

    creer(nom, prenom) {
        return new Client(nom, prenom);
    }
}