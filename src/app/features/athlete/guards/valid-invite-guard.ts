import { APP_PATHS } from '@/app.paths';
import { IAthleteInvitation } from '@/models/IAthlete';
import { Firestore } from '@/services/firestore/firestore';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';

export const validInviteGuard: CanActivateFn = async (route, _state) => {
  if (!hasInviteId(route)) {
    goToLogin(route);
    return false;
  }

  if (!(await isValidInvite(route))) {
    goToLogin(route);
    return false;
  }

  return true;
};

function goToLogin(route: ActivatedRouteSnapshot): void {
  const router = inject(Router);
  const { baseRoute } = route.data as { baseRoute: string };

  router.navigate([baseRoute, APP_PATHS.signIn]);
}

function hasInviteId(route: ActivatedRouteSnapshot) {
  return !!route.paramMap.get('inviteId');
}

async function isValidInvite(route: ActivatedRouteSnapshot) {
  const firestore = inject(Firestore);

  const inviteId = route.paramMap.get('inviteId');

  const invite = await firestore.findOne<IAthleteInvitation>({
    collection: 'invitations',
    queryParams: {
      fieldPath: '__name__',
      operator: '==',
      value: inviteId,
    },
  });

  return !!invite;
}
