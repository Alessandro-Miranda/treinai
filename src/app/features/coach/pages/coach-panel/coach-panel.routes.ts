import { Routes } from '@angular/router';

export const coachPanelRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('../dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'alunos',
    loadComponent: () => import('../athletes-list/athletes-list').then((m) => m.AthletesList),
  },
];
