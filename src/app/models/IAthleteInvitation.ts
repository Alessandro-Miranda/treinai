export interface IAthleteInvitation {
  name: string;
  email: string;
  coachId: string;
  status: 'pending' | 'accepted';
  studentId?: string;
}
