import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.scss'
})
export class AppointmentListComponent {

  appointments = [
    {
      time: '09:00 AM',
      patient: 'Juha Lahtinen',
      id: '240545-123Y',
      type: 'Remote Appointment',
      expanded: true,
      message:
        'Hello doctor, thank you for accepting the appointment. I need help regarding symptoms that started last week.'
    },
    {
      time: '09:45 AM',
      patient: 'Kaarina Mäkinen',
      id: '210637-963A',
      type: 'Remote Appointment'
    },
    {
      time: '10:30 AM',
      patient: 'Antti Virtanen',
      id: '060526-741B',
      type: 'Clinic Visit'
    },
    {
      time: '11:15 AM',
      patient: 'Mari Hiltunen',
      id: '060526-741B',
      type: 'Phone Consultation'
    },
    {
      time: '01:00 PM',
      patient: 'Petri Niemi',
      id: '060526-741B',
      type: 'Consultation'
    }
  ];

}