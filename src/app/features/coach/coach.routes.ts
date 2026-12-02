import { APP_PATHS } from '@/app.paths';
import { userAuthenticatedGuard } from '@/guards/auth/user-authenticated-guard';
import { UserRole } from '@/models/IUserData';
import { Routes } from '@angular/router';

export const coachRoutes: Routes = [
  {
    path: '',
    redirectTo: 'painel',
    pathMatch: 'full',
  },
  {
    path: 'painel',
    canActivate: [userAuthenticatedGuard],
    data: {
      baseRoute: APP_PATHS.coach.base,
      role: UserRole.COACH,
    },
    loadComponent: () => import('./pages/coach-panel/coach-panel').then((m) => m.CoachPanel),
    loadChildren: () =>
      import('./pages/coach-panel/coach-panel.routes').then((m) => m.coachPanelRoutes),
  },
  {
    path: APP_PATHS.signIn,
    loadComponent: () =>
      import('@/features/auth/pages/coach-sign-in/coach-sign-in').then((m) => m.CoachSignIn),
  },
  {
    path: APP_PATHS.signUp,
    loadComponent: () =>
      import('@/features/auth/pages/coach-sign-up/coach-sign-up').then((m) => m.CoachSignUp),
  },
];
