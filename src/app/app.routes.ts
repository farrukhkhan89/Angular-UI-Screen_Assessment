import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { VisitFormComponent } from './features/visit-form/visit-form.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
  {
    path: 'visit-form',
    component: VisitFormComponent
  }
];