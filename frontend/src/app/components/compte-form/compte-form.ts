import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CompteService } from '../../services/compte';
import { ClientService } from '../../services/client';
import { Client } from '../../models/client.model';
import { TypeCompte } from '../../models/compte.model';

@Component({
  selector: 'app-compte-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './compte-form.html',
  styleUrls: ['./compte-form.css']
})
export class CompteFormComponent implements OnInit {
  clientId: number | null = null;
  clients: Client[] = [];
  selectedClientId: number | null = null;
  selectedType: string = TypeCompte.COURANT;
  submitted = false;
  types = Object.values(TypeCompte);

  constructor(
    private compteService: CompteService,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.clientId = this.route.snapshot.params['clientId'];
    if (this.clientId) {
      this.selectedClientId = this.clientId;
    }
    this.retrieveClients();
  }

  retrieveClients(): void {
    this.clientService.getAllClients()
      .subscribe({
        next: (data) => {
          this.clients = data;
        },
        error: (e) => console.error(e)
      });
  }

  saveCompte(): void {
    if (this.selectedClientId) {
      this.compteService.ouvrirCompte(this.selectedClientId, this.selectedType)
        .subscribe({
          next: (res) => {
            console.log(res);
            this.submitted = true;
            this.router.navigate(['/comptes']);
          },
          error: (e) => console.error(e)
        });
    }
  }

  newCompte(): void {
    this.submitted = false;
    this.selectedClientId = null;
    this.selectedType = TypeCompte.COURANT;
  }
}
