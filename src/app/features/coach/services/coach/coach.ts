import { IUserData } from '@/models/IUserData';
import { FirebaseAuth } from '@/services/firebase-auth/firebase-auth';
import { inject, Service } from '@angular/core';

@Service()
export class Coach {
  private readonly _firebaseAuth = inject(FirebaseAuth);

  getCoachData(): IUserData | undefined {
    const data = this._firebaseAuth.getCurrentUser();

    return data ? { ...data, role: 'coach' } : undefined;
  }
}
