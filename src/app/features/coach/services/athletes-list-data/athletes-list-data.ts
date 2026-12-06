import { ICoachAthleteBond } from '@/models/ICoachAthleteBond';
import { IUserData } from '@/models/IUserData';
import { Firestore } from '@/services/firestore/firestore';
import { UserAvatarUtils } from '@/shared/utils/user-avatar';
import { inject, Service } from '@angular/core';

@Service()
export class AthletesListData {
  private readonly _firestoreService = inject(Firestore);

  async getAthletesList(coachId: string): Promise<IUserData[] | undefined> {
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

  private async _getAthletesData(ids: string[]): Promise<IUserData[]> {
    const athletes = await this._firestoreService.findAll<IUserData>({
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
