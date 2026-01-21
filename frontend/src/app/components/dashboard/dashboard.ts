import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client';
import { CompteService } from '../../services/compte';
import { TransactionService } from '../../services/transaction';
import { TypeTransaction, Transaction } from '../../models/transaction.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  stats = [
    { label: 'Clients', value: 0, color: 'bg-emerald-50', border: 'border-emerald-200' },
    { label: 'Dépôts du jour', value: 0, color: 'bg-amber-50', border: 'border-amber-200' },
    { label: 'Comptes', value: 0, color: 'bg-sky-50', border: 'border-sky-200' },
    { label: 'Opérations', value: 0, color: 'bg-violet-50', border: 'border-violet-200' }
  ];
  search = '';
  loading = true;
  collapsed = false;
  clients: any[] = [];

  constructor(
    private clientService: ClientService,
    private compteService: CompteService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    const today = new Date();
    const iso = today.toISOString().slice(0, 10); // YYYY-MM-DD

    this.clientService.getAllClients().subscribe({
      next: (clients) => {
        this.setStat('Clients', clients.length);
        this.clients = clients || [];
      },
      error: (e) => console.error(e)
    });

    this.compteService.getAllComptes().subscribe({
      next: (comptes) => {
        this.setStat('Comptes', comptes.length);

        const calls = comptes.map(c =>
          this.transactionService.getHistorique(c.id!, iso, iso)
        );
        if (calls.length === 0) {
          this.setStat('Opérations', 0);
          this.setStat('Dépôts du jour', 0);
          this.loading = false;
          return;
        }
        forkJoin(calls).subscribe({
          next: (historiques: Transaction[][]) => {
            const all = historiques.flat();
            const operationsCount = all.length;
            const depotJour = all
              .filter(t => t.type === TypeTransaction.VERSEMENT)
              .reduce((sum, t) => sum + (t.montant || 0), 0);
            this.setStat('Opérations', operationsCount);
            this.setStat('Dépôts du jour', depotJour);
            this.loading = false;
          },
          error: (e) => {
            console.error(e);
            this.loading = false;
          }
        });
      },
      error: (e) => {
        console.error(e);
        this.loading = false;
      }
    });
  }

  private setStat(label: string, value: number): void {
    const idx = this.stats.findIndex(s => s.label === label);
    if (idx !== -1) {
      this.stats[idx] = { ...this.stats[idx], value };
    }
  }

  filteredClients() {
    const s = this.search.trim().toLowerCase();
    if (!s) return [];
    return (this.clients || []).filter((c: any) =>
      (c.nom || '').toLowerCase().includes(s) ||
      (c.prenom || '').toLowerCase().includes(s) ||
      (c.courriel || '').toLowerCase().includes(s)
    ).slice(0, 8);
  }
}
