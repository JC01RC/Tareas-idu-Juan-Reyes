import { Routes } from '@angular/router';
import { ClientsComponent } from './pages/clients/clients';
import { ClientsCardsComponent } from './pages/clients-cards/clients-cards';
import { LoginComponent } from './pages/auth/login/login';
import { EditComponent } from './pages/profile/edit/edit';

export const routes: Routes = [
  { path: 'clients', component: ClientsComponent },
  { path: 'clients-cards', component: ClientsCardsComponent },
  { path: 'auth/login', component: LoginComponent },
  { path: 'profile/edit', component: EditComponent },
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
];
