import { userAuthenticatedGuard } from '@/guards/auth/user-authenticated-guard';
import { Routes } from '@angular/router';

export const coachRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    canActivate: [userAuthenticatedGuard],
    data: {
      baseRoute: 'professor'
    },
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('@/features/auth/pages/coach-sign-in/coach-sign-in').then((m) => m.CoachSignIn),
  },
  {
    path: 'cadastro',
    loadComponent: () =>
      import('@/features/auth/pages/coach-sign-up/coach-sign-up').then((m) => m.CoachSignUp),
  },
];
