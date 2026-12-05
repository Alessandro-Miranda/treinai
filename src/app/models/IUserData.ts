export enum UserRole {
  COACH = 'coach',
  ATHLETE = 'athlete',
}

export interface IAuthenticatedUser {
  uid: string;
  name: string;
  email: string;
  profilePicture?: string;
}

export interface IUserData extends IAuthenticatedUser {
  role: 'coach' | 'athlete';
}
