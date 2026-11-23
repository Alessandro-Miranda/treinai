import { APP_PATHS } from '@/app.paths';
import { userAuthenticatedGuard } from '@/guards/auth/user-authenticated-guard';
import { Routes } from '@angular/router';
import { validInviteGuard } from './guards/valid-invite-guard';

export const athleteRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'painel',
    canActivate: [userAuthenticatedGuard],
    data: {
      baseRoute: APP_PATHS.athlete.base,
    },
    loadComponent: () => import('./pages/athlete-panel/athlete-panel').then((m) => m.AthletePanel),
    loadChildren: () =>
      import('./pages/athlete-panel/athlete-panel.routes').then((m) => m.athletePanelRoutes),
  },
  {
    path: 'invite/:inviteId',
    canActivate: [validInviteGuard],
    data: {
      baseRoute: APP_PATHS.athlete.base,
    },
    loadComponent: () => import('./pages/invite/invite').then((m) => m.Invite),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('@/features/auth/pages/athlete-sign-in/athlete-sign-in').then((m) => m.AthleteSignIn),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
