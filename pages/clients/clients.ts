import { Component } from '@angular/core';
import { SidebarComponent } from '../../components/shared/sidebar/sidebar';

interface Client {
  email: string;
  name: string;
  balance: string;
  status: string;
  lastTransaction: string;
  registerDate: string;
}

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './clients.html',
  styleUrl: './clients.css'
})
export class ClientsComponent {
  clients: Client[] = [
    { email: 'juan.perez@domain.com',     name: 'Juan Pérez',       balance: '$1,250.00', status: 'Suspendido', lastTransaction: '24/Dic/2025 11:30:15', registerDate: '15-Nov-2024' },
    { email: 'maria.gonzalez@domain.com', name: 'María González',   balance: '$45.75',    status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '10-Dic-2024' },
    { email: 'carlos.sodr@domain.com',    name: 'Carlos Rodríguez', balance: '$2,100.20', status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '01-Ene-2025' },
    { email: 'carlos.garcia@domain.com',  name: 'Ana García',       balance: '$279.75',   status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '01-Ene-2025' },
    { email: 'juan.gonzalez@domain.com',  name: 'María Rodríguez',  balance: '$2,100.20', status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '01-Ene-2025' },
    { email: 'maria.garzez@domain.com',   name: 'Ania Gonzalez',    balance: '$45.75',    status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '01-Ene-2025' },
    { email: 'carlos.perez@domain.com',   name: 'Carlos Rodríguez', balance: '$200.00',   status: 'Activo',     lastTransaction: '24/Dic/2025 09:12:03', registerDate: '01-Ene-2025' },
  ];
}
