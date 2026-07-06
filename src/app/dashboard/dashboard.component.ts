import { Component } from '@angular/core';
import { HeaderComponent } from '../shared/components/header/header.component';
import { TopMenuComponent } from '../shared/components/top-menu/top-menu.component';
import { AppointmentListComponent } from '../shared/components/appointment-list/appointment-list.component';
import { QuickActionsComponent } from '../shared/components/quick-actions/quick-actions.component';
import { RecentPatientsComponent } from '../shared/components/recent-patients/recent-patients.component';
import { NotesComponent } from '../shared/components/notes/notes.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    HeaderComponent,
    TopMenuComponent,
    AppointmentListComponent,
    QuickActionsComponent,
    RecentPatientsComponent,
    NotesComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {}