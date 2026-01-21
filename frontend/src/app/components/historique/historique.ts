import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historique.html',
  styleUrls: ['./historique.css']
})
export class HistoriqueComponent implements OnInit {
  transactions: Transaction[] = [];
  compteId: number | null = null;
  dateDebut: string = new Date().toISOString().split('T')[0];
  dateFin: string = new Date().toISOString().split('T')[0];
  isLoading = false;

  constructor(
    private transactionService: TransactionService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.compteId = this.route.snapshot.params['compteId'];
    if (this.compteId) {
        // Set default range to current month
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        this.dateDebut = firstDay.toISOString().split('T')[0];
        this.dateFin = now.toISOString().split('T')[0];
        this.getHistorique();
    }
  }

  getHistorique(): void {
    if (this.compteId) {
      this.isLoading = true;
      this.transactionService.getHistorique(this.compteId, this.dateDebut, this.dateFin)
        .subscribe({
          next: (data) => {
            this.transactions = data;
            this.isLoading = false;
          },
          error: (e) => { console.error(e); this.isLoading = false; }
        });
    }
  }

  badgeClass(t: Transaction): string {
    const isCredit = t.type === 'VERSEMENT' || (!!t.compteDestinationNumero && t.type === 'VIREMENT');
    return isCredit
      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
      : 'bg-red-50 text-red-700 border border-red-200';
  }
}
