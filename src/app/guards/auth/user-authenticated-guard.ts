import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { IUserData, UserRole } from '@/models/IUserData';
import { Firestore } from '@/services/firestore/firestore';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { User } from 'firebase/auth';

export const userAuthenticatedGuard: CanActivateFn = async (route, _state) => {
  const router = inject(Router);
  const { baseRoute, role } = route.data as { baseRoute: string; role: UserRole };

  const user = getCurrentUser();

  if (!user) {
    navigateToSignIn(router, baseRoute);
    return false;
  }

  const userRole = await getUserRole(user.uid);

  if (!userRole || userRole !== role) {
    navigateToSignIn(router, baseRoute);
    return false;
  }

  return true;
};

function navigateToSignIn(router: Router, baseRoute: string) {
  router.navigate([baseRoute, APP_PATHS.signIn]);
}

function getCurrentUser(): User | null {
  const authState = auth;
  return authState.currentUser;
}

async function getUserRole(userId: string): Promise<'coach' | 'athlete' | null> {
  const firestore = inject(Firestore);

  const userData = await firestore.findOne<IUserData>({
    collection: 'users',
    queryParams: {
      fieldPath: '__name__',
      operator: '==',
      value: userId,
    },
  });

  return userData?.role || null;
}
