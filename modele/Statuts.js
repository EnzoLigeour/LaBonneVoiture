export const statuts = {
    A_VENIR: 'à venir',
    EN_COURS: 'en cours',
    TERMINEE: 'terminée',
    ANNULEE: 'annulée',
    FIN_ANTICIPEE: 'fin anticipée',
    DEPASSEE: 'dépasseé'
}

const TRANSITIONS = Object.freeze({
    [statuts.A_VENIR]: [statuts.EN_COURS, statuts.ANNULEE],
    [statuts.EN_COURS]: [statuts.ANNULEE, statuts.TERMINEE, statuts.FIN_ANTICIPEE],
    [statuts.TERMINEE]: [],
    [statuts.ANNULEE]: [],
    [statuts.FIN_ANTICIPEE]: [],
    [statuts.DEPASSEE]: []
});

export function transitionValide(statutActuel, statutSuivant) {
    const transitionsPossibles = TRANSITIONS[statutActuel] || [];
    return transitionsPossibles.includes(statutSuivant);
}