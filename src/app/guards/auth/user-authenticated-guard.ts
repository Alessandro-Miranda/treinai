import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { User } from 'firebase/auth';

export const userAuthenticatedGuard: CanActivateFn = (route, _state) => {
  const router = inject(Router);
  const { baseRoute } = route.data as { baseRoute: string };

  const user = getCurrentUser();
  console.log(user);

  if (!user) {
    router.navigate([baseRoute, APP_PATHS.signIn]);
    return false;
  }

  return true;
};

function getCurrentUser(): User | null {
  const authState = auth
  return authState.currentUser;
}