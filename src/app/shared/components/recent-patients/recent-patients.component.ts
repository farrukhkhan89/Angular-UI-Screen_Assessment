import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-recent-patients',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl:'./recent-patients.component.html',
  styleUrl:'./recent-patients.component.scss'
})
export class RecentPatientsComponent{

patients=[

'Olavi Virtanen',

'Juhani Korhonen',

'Riikka Mäkelä',

'Mikko Nieminen',

'Aino Salminen'

];

}