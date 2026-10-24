import { auth } from '@/core/firebase/firebase.config';
import { Service } from '@angular/core';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  User,
} from 'firebase/auth';
import { ISignInFormData, ISignUpFormData } from '../models/IAuthForm';

@Service()
export class Auth {
  async socialSignIn() {
    const provider = new GoogleAuthProvider();

    return signInWithPopup(auth, provider);
  }

  async performSignInWithEmailAndPassword({ email, password }: ISignInFormData) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async createAccountAndSigIn(data: Omit<ISignUpFormData, 'passwordConfirm'>) {
    const { email, name, password } = data;
    const { user } = await createUserWithEmailAndPassword(auth, email, password);

    if (!user) throw new Error('An error has occured creating an account');

    await this._updateUserDisplayName(user, name);

    return this.performSignInWithEmailAndPassword({
      email,
      password,
    });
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
