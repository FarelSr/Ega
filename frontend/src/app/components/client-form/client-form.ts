import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClientService } from '../../services/client';
import { CompteService } from '../../services/compte';
import { Compte } from '../../models/compte.model';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './client-form.html',
  styleUrls: ['./client-form.css']
})
export class ClientFormComponent implements OnInit {
  client: Client = {
    nom: '',
    prenom: '',
    dateNaissance: '',
    sexe: '',
    adresse: '',
    telephone: '',
    courriel: '',
    nationalite: ''
  };
  submitted = false;
  isAddMode = true;
  id: number | null = null;
  activeTab: 'infos' | 'comptes' = 'infos';
  comptes: Compte[] = [];

  constructor(
    private clientService: ClientService,
    private compteService: CompteService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.isAddMode = !this.id;
    
    if (!this.isAddMode && this.id) {
        this.getClient(this.id);
        this.loadComptes(this.id);
    }
  }

  getClient(id: number): void {
    this.clientService.getClientById(id)
      .subscribe({
        next: (data) => {
          this.client = data;
        },
        error: (e) => console.error(e)
      });
  }

  saveClient(): void {
    const data = {
      nom: this.client.nom,
      prenom: this.client.prenom,
      dateNaissance: this.client.dateNaissance,
      sexe: this.client.sexe,
      adresse: this.client.adresse,
      telephone: this.client.telephone,
      courriel: this.client.courriel,
      nationalite: this.client.nationalite
    };

    if (this.isAddMode) {
        this.clientService.createClient(data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            this.router.navigate(['/clients']);
            },
            error: (e) => console.error(e)
        });
    } else {
        this.clientService.updateClient(this.id!, data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            this.router.navigate(['/clients']);
            },
            error: (e) => console.error(e)
        });
    }
  }

  newClient(): void {
    this.submitted = false;
    this.client = {
      nom: '',
      prenom: '',
      dateNaissance: '',
      sexe: '',
      adresse: '',
      telephone: '',
      courriel: '',
      nationalite: ''
    };
  }

  loadComptes(clientId: number): void {
    this.compteService.getAllComptes().subscribe({
      next: (data) => {
        this.comptes = (data || []).filter(c => c.proprietaireId === clientId);
      },
      error: (e) => console.error(e)
    });
  }
}
