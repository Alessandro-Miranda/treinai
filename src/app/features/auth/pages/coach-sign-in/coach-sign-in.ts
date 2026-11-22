import { APP_PATHS } from '@/app.paths';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { SignInForm } from '../../components/sign-in-form/sign-in-form';
import { ISignInFormData } from '../../models/IAuthForm';
import { Auth } from '../../services/auth/auth';

@Component({
  imports: [SignInForm, ToastModule],
  providers: [MessageService],
  selector: 'app-coach-sign-in',
  styleUrl: './coach-sign-in.scss',
  templateUrl: './coach-sign-in.html',
})
export class CoachSignIn {
  private readonly _authService = inject(Auth);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(MessageService);

  async onSignIn(data: ISignInFormData) {
    try {
      const { user } = await this._authService.performSignInWithEmailAndPassword(data);

      if (!user) throw new Error('Sign-in error');

      this._navigateToDashboard();
    } catch (err: unknown) {
      this._showErrorMessage(err);
    }
  }

  async onSignInWithGoogle() {
    try {
      const { user } = await this._authService.socialSignIn();

      if (!user) throw new Error('Sign-in error');

      await this._authService.createUserProfileOnFirestore(user, 'coach');

      this._navigateToDashboard();
    } catch (err: unknown) {
      this._showErrorMessage(err);
      console.error(err);
    }
  }

  onNavigateToSignUp(): void {
    void this._router.navigate([APP_PATHS.coach.base, APP_PATHS.signUp]);
  }

  private _showErrorMessage(error: unknown) {
    const errorMessage = this._authService.mapErrorMessage(error);

    this._toastService.add({
      summary: 'Ops...',
      detail: errorMessage,
      severity: 'error',
    });
  }

  private _navigateToDashboard(): void {
    void this._router.navigate([APP_PATHS.coach.dashboard], { replaceUrl: true });
  }
}
