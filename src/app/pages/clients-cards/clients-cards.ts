import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/shared/sidebar/sidebar';

export interface Customer {
  name: string;
  imageProfile: string;
  email: string;
  phone: string;
  location: string;
  balance: string;
  status: 'Activo' | 'Disponible' | 'Suspendido';
}

@Component({
  selector: 'app-clients-cards',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './clients-cards.html',
  styleUrl: './clients-cards.css'
})
export class ClientsCardsComponent {
  customers: Customer[] = [
    { name: 'NameProfile', imageProfile: 'https://i.pravatar.cc/150?img=1', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '$1,250.00', status: 'Activo' },
    { name: 'John Bright', imageProfile: 'https://i.pravatar.cc/150?img=5', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Activo' },
    { name: 'Noka Luna', imageProfile: 'https://i.pravatar.cc/150?img=9', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Disponible' },
    { name: 'Jonie Livida', imageProfile: 'https://i.pravatar.cc/150?img=10', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: 'EUR500.25', status: 'Activo' },
    { name: 'Sarah Chen', imageProfile: 'https://i.pravatar.cc/150?img=16', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '$785.00', status: 'Activo' },
    { name: 'Michael Nguyen', imageProfile: 'https://i.pravatar.cc/150?img=11', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Disponible' },
    { name: 'Alex Rivera', imageProfile: 'https://i.pravatar.cc/150?img=12', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Activo' },
    { name: 'Pona Sikhan', imageProfile: 'https://i.pravatar.cc/150?img=20', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Activo' },
    { name: 'Priya Singh', imageProfile: 'https://i.pravatar.cc/150?img=21', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: 'EUR320.50', status: 'Activo' },
    { name: 'Erika Fischer', imageProfile: 'https://i.pravatar.cc/150?img=22', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '$1,150.00', status: 'Activo' },
    { name: 'David Kim', imageProfile: 'https://i.pravatar.cc/150?img=14', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Disponible' },
    { name: 'Fatima Hassan', imageProfile: 'https://i.pravatar.cc/150?img=23', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Activo' },
    { name: 'Oliver Jones', imageProfile: 'https://i.pravatar.cc/150?img=15', email: 'customer@email.com', phone: '+1-555-010-XXXX', location: 'New York, USA', balance: '', status: 'Disponible' },
  ];
}
