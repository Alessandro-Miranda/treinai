import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('@/features/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'professor',
    loadChildren: () => import('@/features/coach/coach.routes').then((m) => m.coachRoutes),
  },
  {
    path: 'aluno',
    loadChildren: () => import('@/features/athlete/athlete.routes').then((m) => m.athleteRoutes),
  },
];
