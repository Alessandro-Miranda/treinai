export interface IAthlete {
  uid: string;
  name: string;
  email: string;
  profilePicture?: string;
}

export interface IAthleteInvitation {
  name: string;
  email: string;
  coachId: string;
  status: 'pending' | 'accepted';
  athleteId?: string;
}
