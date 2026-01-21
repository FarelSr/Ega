import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction, OperationRequest } from '../models/transaction.model';
import { Releve } from '../models/releve.model';

const API_URL = 'http://localhost:8081/api/transactions';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  constructor(private http: HttpClient) { }

  versement(operation: OperationRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${API_URL}/versement`, operation);
  }

  retrait(operation: OperationRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${API_URL}/retrait`, operation);
  }

  virement(operation: OperationRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${API_URL}/virement`, operation);
  }

  getHistorique(compteId: number, debut: string, fin: string): Observable<Transaction[]> {
    const params = new HttpParams()
      .set('debut', debut)
      .set('fin', fin);
    return this.http.get<Transaction[]>(`${API_URL}/historique/${compteId}`, { params });
  }

  getReleve(compteId: number, debut: string, fin: string): Observable<Releve> {
    const params = new HttpParams()
      .set('debut', debut)
      .set('fin', fin);
    return this.http.get<Releve>(`${API_URL}/releve/${compteId}`, { params });
  }
}
