import { auth } from '@/core/firebase/firebase.config';
import { IAthlete } from '@/models/IAthlete';
import { IUserAvatar } from '@/models/IUserAvatar';
import { Firestore } from '@/services/firestore/firestore';
import { UserAvatarUtils } from '@/shared/utils/user-avatar';
import { inject, Service } from '@angular/core';
import { IRelationship } from '../models/IRelationship';

@Service()
export class DashboardFacade {
  private readonly _firestoreService = inject(Firestore);

  getProfileData(): IUserAvatar | undefined {
    const user = auth.currentUser;

    if (!user) return undefined;

    return {
      uid: user.uid,
      name: user.displayName ?? '',
      description: 'professor',
      profilePicture: user.photoURL ?? '',
    };
  }

  async getAthletesList(coachId: string): Promise<IAthlete[] | undefined> {
    const relatedAthletesIds = await this._findRelatedAthletes(coachId);

    if (!relatedAthletesIds.length) return;

    return this._getAthletesData(relatedAthletesIds);
  }

  private async _findRelatedAthletes(coachId: string): Promise<string[]> {
    const athletes = await this._firestoreService.findAll<IRelationship>({
      collection: 'coach_athlete_relationship',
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
      collection: 'athlete',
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
