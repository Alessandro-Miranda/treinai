import { IAthlete } from '@/models/IAthlete';
import { IAuthenticatedUser } from '@/models/IUserData';
import { FirebaseAuth } from '@/services/firebase-auth/firebase-auth';
import { Firestore } from '@/services/firestore/firestore';
import { UserAvatarUtils } from '@/shared/utils/user-avatar';
import { inject, Service } from '@angular/core';
import { ICoachAthleteBond } from '../models/ICoachAthleteBond';

@Service()
export class DashboardFacade {
  private readonly _firestoreService = inject(Firestore);
  private readonly _firebaseAuth = inject(FirebaseAuth);

  getCoachData(): IAuthenticatedUser | undefined {
    return this._firebaseAuth.getCurrentUser();
  }

  async getAthletesList(coachId: string): Promise<IAthlete[] | undefined> {
    const relatedAthletesIds = await this._findRelatedAthletes(coachId);

    if (!relatedAthletesIds.length) return;

    return this._getAthletesData(relatedAthletesIds);
  }

  private async _findRelatedAthletes(coachId: string): Promise<string[]> {
    const athletes = await this._firestoreService.findAll<ICoachAthleteBond>({
      collection: 'coach_athlete_bond',
      queryParams: {
        fieldPath: 'coachId',
        operator: '==',
        value: coachId,
      },
    });

    return athletes.map((athlete) => athlete.athleteId);
  }

  private async _getAthletesData(ids: string[]): Promise<IAthlete[]> {
    const athletes = await this._firestoreService.findAll<IAthlete>({
      collection: 'users',
      queryParams: {
        fieldPath: '__name__', // Using the document ID field to query by IDs
        operator: 'in',
        value: ids,
      },
    });

    return athletes.map((athlete) => ({
      ...athlete,
      nameLabel: UserAvatarUtils.createNameLabel(athlete.name),
    }));
  }
}
