import { Transaction } from './transaction.model';

export interface Releve {
  compteId: number;
  numeroCompte: string;
  dateDebut: string;
  dateFin: string;
  soldeInitial: number;
  soldeFinal: number;
  transactions: Transaction[];
}
