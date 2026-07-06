import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.scss'
})
export class QuickActionsComponent {

  actions = [
    { title: 'Sairaalähete', icon: 'note_add' },
    { title: 'Laboratoriotilaus', icon: 'science' },
    { title: 'Todistukset', icon: 'description' },
    { title: 'Resepti', icon: 'receipt_long' },
    { title: 'Kuvantaminen', icon: 'photo_camera' },
    { title: 'Lääkelista', icon: 'medication' }
  ];

}