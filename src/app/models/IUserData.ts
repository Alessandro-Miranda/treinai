export enum UserRole {
  COACH = 'coach',
  ATHLETE = 'athlete',
}

export interface IUserData {
  uid: string;
  name: string;
  description: string;
  role: 'coach' | 'athlete';
}

export interface IAuthenticatedUser {
  uid: string;
  name: string;
  profilePicture?: string;
}
