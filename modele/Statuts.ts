export const statuts = {
    A_VENIR: 'à venir',
    EN_COURS: 'en cours',
    TERMINEE: 'terminée',
    ANNULEE: 'annulée',
    FIN_ANTICIPEE: 'fin anticipée',
    DEPASSEE: 'dépassée'
} as const;

export type Statut = (typeof statuts)[keyof typeof statuts];

const TRANSITIONS: Readonly<Record<Statut, readonly Statut[]>> = Object.freeze({
    [statuts.A_VENIR]: [statuts.EN_COURS, statuts.ANNULEE],
    [statuts.EN_COURS]: [statuts.ANNULEE, statuts.TERMINEE, statuts.FIN_ANTICIPEE],
    [statuts.TERMINEE]: [],
    [statuts.ANNULEE]: [],
    [statuts.FIN_ANTICIPEE]: [],
    [statuts.DEPASSEE]: []
});

export function transitionValide(statutActuel: Statut, statutSuivant: Statut): boolean {
    const transitionsPossibles = TRANSITIONS[statutActuel] || [];
    return transitionsPossibles.includes(statutSuivant);
}
