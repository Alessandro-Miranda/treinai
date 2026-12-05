import { auth } from '@/core/firebase/firebase.config';
import { IAuthenticatedUser, IUserData, UserRole } from '@/models/IUserData';
import { inject, Service } from '@angular/core';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  User,
} from 'firebase/auth';
import { Firestore } from '../firestore/firestore';
import { ISignInFormData, ISignUpFormData } from './models/IAuthForm';

@Service()
export class FirebaseAuth {
  private readonly _firestoreService = inject(Firestore);

  getCurrentUser(): IAuthenticatedUser | undefined {
    const user = auth.currentUser;

    if (!user) return undefined;

    return {
      uid: user.uid,
      name: user.displayName ?? '',
      email: user.email ?? '',
      profilePicture: user.photoURL || undefined,
    };
  }

  async socialSignIn() {
    const provider = new GoogleAuthProvider();

    return signInWithPopup(auth, provider);
  }

  async performSignInWithEmailAndPassword({ email, password }: ISignInFormData) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async createAccountAndSigIn(data: Omit<ISignUpFormData, 'passwordConfirm'>) {
    const { email, name, password, role } = data;
    const { user } = await createUserWithEmailAndPassword(auth, email, password);

    if (!user) throw new Error('An error has occured creating an account');

    await this._updateUserDisplayName(user, name);

    await this.createUserProfileOnFirestore(user, role);

    return this.performSignInWithEmailAndPassword({
      email,
      password,
    });
  }

  async createUserProfileOnFirestore(user: User, role: UserRole) {
    return this._firestoreService.addDocument({
      collection: 'users',
      collectionId: user.uid,
      data: {
        name: user.displayName,
        email: user.email,
        role,
      },
    });
  }

  async createProfileIfNotExists(user: User, role: UserRole) {
    const userData = await this._firestoreService.findOne<IUserData>({
      collection: 'users',
      queryParams: {
        fieldPath: 'email',
        operator: '==',
        value: user.email,
      },
    });

    if (userData) return;

    return this.createUserProfileOnFirestore(user, role);
  }

  private async _updateUserDisplayName(user: User, userName: string) {
    return updateProfile(user, {
      displayName: userName,
    });
  }

  mapErrorMessage(error: unknown) {
    const defaultMessage = 'Ocorreu um erro inesperado. Tente novamente em instantes.';

    if (!(error instanceof FirebaseError)) return defaultMessage;

    switch (error.code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-login-credentials':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'E-mail ou senha inválidos. Confira os dados e tente novamente';
      case 'auth/invalid-email':
        return 'Informe um endereço de e-mail válido';
      default:
        return defaultMessage;
    }
  }
}
