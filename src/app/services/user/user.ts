import { auth } from '@/core/firebase/firebase.config';
import { Service } from '@angular/core';
import { IUserData } from '../../models/IUserData';

@Service()
export class User {
  getProfileData(): IUserData | undefined {
    const user = auth.currentUser;

    if (!user) return undefined;

    return {
      uid: user.uid,
      name: user.displayName ?? '',
      description: 'professor',
      profilePicture: user.photoURL ?? '',
    };
  }
}
