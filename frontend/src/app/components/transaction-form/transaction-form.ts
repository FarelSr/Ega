import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction';
import { CompteService } from '../../services/compte';
import { Compte } from '../../models/compte.model';
import { OperationRequest, TypeTransaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-form.html',
  styleUrls: ['./transaction-form.css']
})
export class TransactionFormComponent implements OnInit {
  type: string = TypeTransaction.VERSEMENT;
  types = Object.values(TypeTransaction);
  
  operation: OperationRequest = {
    montant: 0
  };
  
  comptes: Compte[] = [];
  submitted = false;
  message = '';
  isError = false;
  destSearch = '';
  sourceSearch = '';

  constructor(
    private transactionService: TransactionService,
    private compteService: CompteService
  ) { }

  ngOnInit(): void {
    this.retrieveComptes();
  }

  retrieveComptes(): void {
    this.compteService.getAllComptes()
      .subscribe({
        next: (data) => {
          this.comptes = data;
        },
        error: (e) => console.error(e)
      });
  }

  onSubmit(): void {
    this.submitted = true;
    this.message = '';
    this.isError = false;

    if (this.type === TypeTransaction.VERSEMENT) {
      this.transactionService.versement(this.operation).subscribe({
        next: res => {
          this.message = 'Versement effectué avec succès!';
          this.resetForm();
        },
        error: err => {
          this.message = err.error.message || 'Erreur lors du versement';
          this.isError = true;
        }
      });
    } else if (this.type === TypeTransaction.RETRAIT) {
      this.transactionService.retrait(this.operation).subscribe({
        next: res => {
          this.message = 'Retrait effectué avec succès!';
          this.resetForm();
        },
        error: err => {
          this.message = err.error.message || 'Erreur lors du retrait';
          this.isError = true;
        }
      });
    } else if (this.type === TypeTransaction.VIREMENT) {
      this.transactionService.virement(this.operation).subscribe({
        next: res => {
          this.message = 'Virement effectué avec succès!';
          this.resetForm();
        },
        error: err => {
          this.message = err.error.message || 'Erreur lors du virement';
          this.isError = true;
        }
      });
    }
  }

  resetForm(): void {
    this.operation = { montant: 0 };
    this.submitted = false;
    this.destSearch = '';
    this.sourceSearch = '';
  }

  filteredComptes(listType: 'source' | 'dest') {
    const s = (listType === 'source' ? this.sourceSearch : this.destSearch).trim().toLowerCase();
    if (!s) return this.comptes || [];
    return (this.comptes || []).filter(c =>
      (c.numero || '').toLowerCase().includes(s) ||
      (c.proprietaireNomComplet || '').toLowerCase().includes(s)
    );
  }

  preview() {
    const montant = this.operation.montant || 0;
    const source = (this.comptes || []).find(c => c.id === this.operation.compteSourceId);
    const dest = (this.comptes || []).find(c => c.id === this.operation.compteDestinationId);
    if (this.type === TypeTransaction.VERSEMENT && dest) {
      return { dest: (dest.solde || 0) + montant };
    }
    if (this.type === TypeTransaction.RETRAIT && source) {
      return { source: (source.solde || 0) - montant };
    }
    if (this.type === TypeTransaction.VIREMENT && source && dest) {
      return { source: (source.solde || 0) - montant, dest: (dest.solde || 0) + montant };
    }
    return {};
  }
}
