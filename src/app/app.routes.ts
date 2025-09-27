import { Routes } from '@angular/router';
import { Ingreso } from './components/ingreso/ingreso';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component:Ingreso
  },
  {
    path: 'Dashboard',
    component: Dashboard
  },
];
