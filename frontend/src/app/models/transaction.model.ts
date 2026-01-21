export enum TypeTransaction {
  VERSEMENT = 'VERSEMENT',
  RETRAIT = 'RETRAIT',
  VIREMENT = 'VIREMENT'
}

export interface Transaction {
  id?: number;
  type: TypeTransaction;
  montant: number;
  dateTransaction: string;
  compteSourceNumero?: string;
  compteDestinationNumero?: string;
}

export interface OperationRequest {
  compteSourceId?: number;
  compteDestinationId?: number;
  montant: number;
}
