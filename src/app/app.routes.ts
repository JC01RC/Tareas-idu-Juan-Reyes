import { Routes } from '@angular/router';
import { ClientsComponent } from './pages/clients/clients';
import { ClientsCardsComponent } from './pages/clients-cards/clients-cards';

export const routes: Routes = [
  { path: 'clients', component: ClientsComponent },
  { path: 'clients-cards', component: ClientsCardsComponent },
  { path: '', redirectTo: 'clients-cards', pathMatch: 'full' },
];
