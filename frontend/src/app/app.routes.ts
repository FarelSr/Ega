import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ClientListComponent } from './components/client-list/client-list';
import { ClientFormComponent } from './components/client-form/client-form';
import { CompteListComponent } from './components/compte-list/compte-list';
import { CompteFormComponent } from './components/compte-form/compte-form';
import { TransactionFormComponent } from './components/transaction-form/transaction-form';
import { HistoriqueComponent } from './components/historique/historique';
import { ReleveComponent } from './components/releve/releve';
import { authGuard } from './guards/auth.guard';
import { DashboardComponent } from './components/dashboard/dashboard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'clients', component: ClientListComponent, canActivate: [authGuard] },
  { path: 'clients/add', component: ClientFormComponent, canActivate: [authGuard] },
  { path: 'clients/:id', component: ClientFormComponent, canActivate: [authGuard] },
  { path: 'comptes', component: CompteListComponent, canActivate: [authGuard] },
  { path: 'comptes/add', component: CompteFormComponent, canActivate: [authGuard] },
  { path: 'comptes/add/:clientId', component: CompteFormComponent, canActivate: [authGuard] },
  { path: 'transactions', component: TransactionFormComponent, canActivate: [authGuard] },
  { path: 'historique/:compteId', component: HistoriqueComponent, canActivate: [authGuard] },
  { path: 'releve/:compteId', component: ReleveComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'clients', pathMatch: 'full' }
];
