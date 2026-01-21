import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Compte } from '../models/compte.model';

const API_URL = 'http://localhost:8081/api/comptes';

@Injectable({
  providedIn: 'root'
})
export class CompteService {

  constructor(private http: HttpClient) { }

  getAllComptes(): Observable<Compte[]> {
    return this.http.get<Compte[]>(API_URL);
  }

  getCompteById(id: number): Observable<Compte> {
    return this.http.get<Compte>(`${API_URL}/${id}`);
  }

  ouvrirCompte(clientId: number, type: string): Observable<Compte> {
    return this.http.post<Compte>(API_URL, { clientId, type });
  }
}
