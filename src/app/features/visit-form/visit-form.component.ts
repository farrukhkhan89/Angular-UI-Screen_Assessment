import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-visit-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatDividerModule
  ],
  templateUrl: './visit-form.component.html',
  styleUrl: './visit-form.component.scss'
})
export class VisitFormComponent {

  visitForm!: FormGroup;

  constructor(private fb: FormBuilder) {

    this.visitForm = this.fb.group({
      patientName: [''],
      birthDate: [''],
      patientId: [''],
      visitType: [''],
      visitReason: [''],
      status: ['draft'],
      doctor: ['Tuomas Veikko Kerola'],
      appointmentDate: ['29/10/2024 14:49'],
      notes: ['']
    });

  }

  save() {
    console.log(this.visitForm.value);
  }

  close() {
    console.log('Close');
  }
}