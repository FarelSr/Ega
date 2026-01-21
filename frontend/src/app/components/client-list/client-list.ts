import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientService } from '../../services/client';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './client-list.html',
  styleUrls: ['./client-list.css']
})
export class ClientListComponent implements OnInit {
  clients?: Client[];
  currentClient: Client = {
    nom: '',
    prenom: '',
    dateNaissance: '',
    sexe: '',
    adresse: '',
    telephone: '',
    courriel: '',
    nationalite: ''
  };
  currentIndex = -1;
  title = '';
  isLoading = true;

  constructor(private clientService: ClientService) { }

  ngOnInit(): void {
    this.retrieveClients();
  }

  retrieveClients(): void {
    this.clientService.getAllClients()
      .subscribe({
        next: (data) => {
          this.clients = data;
          console.log(data);
          this.isLoading = false;
        },
        error: (e) => {
          console.error(e);
          this.isLoading = false;
        }
      });
  }

  refreshList(): void {
    this.retrieveClients();
    this.currentClient = {
        nom: '',
        prenom: '',
        dateNaissance: '',
        sexe: '',
        adresse: '',
        telephone: '',
        courriel: '',
        nationalite: ''
      };
    this.currentIndex = -1;
  }

  setActiveClient(client: Client, index: number): void {
    this.currentClient = client;
    this.currentIndex = index;
  }

  deleteClient(id: number): void {
    this.clientService.deleteClient(id)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.refreshList();
        },
        error: (e) => console.error(e)
      });
  }
}
