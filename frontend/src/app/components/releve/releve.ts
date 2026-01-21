import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TransactionService } from '../../services/transaction';
import { Releve } from '../../models/releve.model';

@Component({
  selector: 'app-releve',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './releve.html',
  styleUrls: ['./releve.css']
})
export class ReleveComponent implements OnInit {
  releve?: Releve;
  compteId: number | null = null;
  dateDebut: string = new Date().toISOString().split('T')[0];
  dateFin: string = new Date().toISOString().split('T')[0];

  constructor(
    private transactionService: TransactionService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.compteId = this.route.snapshot.params['compteId'];
    if (this.compteId) {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        this.dateDebut = firstDay.toISOString().split('T')[0];
        this.dateFin = now.toISOString().split('T')[0];
        this.getReleve();
    }
  }

  getReleve(): void {
    if (this.compteId) {
      this.transactionService.getReleve(this.compteId, this.dateDebut, this.dateFin)
        .subscribe({
          next: (data) => {
            this.releve = data;
          },
          error: (e) => console.error(e)
        });
    }
  }

  imprimer(): void {
    window.print();
  }
}
