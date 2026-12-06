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
    loadComponent: () => import('../athletes/athlete-list/athlete-list').then((m) => m.AthleteList),
  },
  {
    path: 'alunos/:id',
    loadComponent: () =>
      import('../athletes/athlete-details/athlete-details').then((m) => m.AthleteDetails),
  },
];
