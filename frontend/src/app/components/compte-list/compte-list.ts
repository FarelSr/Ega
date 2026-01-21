import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CompteService } from '../../services/compte';
import { TransactionService } from '../../services/transaction';
import { OperationRequest } from '../../models/transaction.model';
import { Compte } from '../../models/compte.model';

@Component({
  selector: 'app-compte-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './compte-list.html',
  styleUrls: ['./compte-list.css']
})
export class CompteListComponent implements OnInit {
  comptes?: Compte[];
  currentCompte?: Compte;
  currentIndex = -1;
  clientId: number | null = null;
  isLoading = true;

  showModal = false;
  modalType: 'VERSEMENT' | 'RETRAIT' | 'VIREMENT' | null = null;
  operation: OperationRequest = { montant: 0 };
  destSearch = '';

  constructor(
    private compteService: CompteService,
    private transactionService: TransactionService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // We could filter by client if API supported it, but for now we get all.
    // If backend supported /clients/{id}/comptes, we would use that.
    // Assuming we want to see all accounts or filter client side.
    this.retrieveComptes();
  }

  retrieveComptes(): void {
    this.compteService.getAllComptes()
      .subscribe({
        next: (data) => {
          this.comptes = data;
          console.log(data);
          this.isLoading = false;
        },
        error: (e) => {
          console.error(e);
          this.isLoading = false;
        }
      });
  }

  setActiveCompte(compte: Compte, index: number): void {
    this.currentCompte = compte;
    this.currentIndex = index;
  }

  openTransaction(type: 'VERSEMENT' | 'RETRAIT' | 'VIREMENT', compte: Compte): void {
    this.modalType = type;
    this.showModal = true;
    this.operation = { montant: 0 };
    this.destSearch = '';
    if (type === 'VERSEMENT') {
      this.operation.compteDestinationId = compte.id;
      this.operation.compteSourceId = undefined;
    } else if (type === 'RETRAIT') {
      this.operation.compteSourceId = compte.id;
      this.operation.compteDestinationId = undefined;
    } else {
      this.operation.compteSourceId = compte.id;
      this.operation.compteDestinationId = undefined;
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.modalType = null;
    this.operation = { montant: 0 };
  }

  submitTransaction(): void {
    if (!this.modalType) return;
    if (this.modalType === 'VERSEMENT') {
      this.transactionService.versement(this.operation).subscribe({
        next: () => { this.closeModal(); this.retrieveComptes(); },
        error: (e) => console.error(e)
      });
    } else if (this.modalType === 'RETRAIT') {
      this.transactionService.retrait(this.operation).subscribe({
        next: () => { this.closeModal(); this.retrieveComptes(); },
        error: (e) => console.error(e)
      });
    } else {
      // Virement requires destination selection; for demo keep same as operation fields.
      this.transactionService.virement(this.operation).subscribe({
        next: () => { this.closeModal(); this.retrieveComptes(); },
        error: (e) => console.error(e)
      });
    }
  }

  filteredComptes() {
    const s = this.destSearch.trim().toLowerCase();
    if (!s) return this.comptes || [];
    return (this.comptes || []).filter(c =>
      (c.numero || '').toLowerCase().includes(s) ||
      (c.proprietaireNomComplet || '').toLowerCase().includes(s)
    );
  }

  getSoldePreview() {
    const montant = this.operation.montant || 0;
    const source = (this.comptes || []).find(c => c.id === this.operation.compteSourceId);
    const dest = (this.comptes || []).find(c => c.id === this.operation.compteDestinationId);
    if (this.modalType === 'VERSEMENT' && dest) {
      return { dest: (dest.solde || 0) + montant };
    }
    if (this.modalType === 'RETRAIT' && source) {
      return { source: (source.solde || 0) - montant };
    }
    if (this.modalType === 'VIREMENT' && source && dest) {
      return { source: (source.solde || 0) - montant, dest: (dest.solde || 0) + montant };
    }
    return {};
  }
}
