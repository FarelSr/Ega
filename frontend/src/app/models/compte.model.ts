export enum TypeCompte {
  COURANT = 'COURANT',
  EPARGNE = 'EPARGNE'
}

export interface Compte {
  id?: number;
  numero?: string;
  type: TypeCompte;
  dateCreation?: string;
  solde?: number;
  proprietaireId: number;
  proprietaireNomComplet?: string;
}
