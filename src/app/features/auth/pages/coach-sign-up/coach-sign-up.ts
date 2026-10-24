import { APP_PATHS } from '@/app.paths';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { FloatLabel } from 'primeng/floatlabel';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputPassword } from 'primeng/inputpassword';
import { InputText } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ISignUpForm } from '../../models/IAuthForm';
import { Auth } from '../../services/auth';

@Component({
  imports: [
    ReactiveFormsModule,
    FloatLabel,
    InputText,
    IconField,
    InputIcon,
    InputPassword,
    ButtonDirective,
    ToastModule,
  ],
  providers: [MessageService],
  selector: 'app-coach-sign-up',
  styleUrl: './coach-sign-up.scss',
  templateUrl: './coach-sign-up.html',
})
export class CoachSignUp {
  private readonly _fb = inject(FormBuilder);
  private readonly _toastService = inject(MessageService);
  private readonly _authService = inject(Auth);
  private readonly _router = inject(Router);

  signUpForm = this._fb.group<ISignUpForm>(
    {
      name: this._fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
      email: this._fb.nonNullable.control('', [Validators.required, Validators.email]),
      password: this._fb.nonNullable.control('', [Validators.required, Validators.minLength(8)]),
      passwordConfirm: this._fb.nonNullable.control('', [
        Validators.required,
        Validators.minLength(8),
      ]),
    },
    {
      validators: this._passwordConfirmValidator(),
    },
  );

  isNameInvalid() {
    const name = this.signUpForm.controls.name;
    return name.invalid && name.dirty;
  }

  isEmailInvalid() {
    const email = this.signUpForm.controls.email;
    return email.invalid && email.dirty;
  }

  isPasswordInvalid() {
    const pwd = this.signUpForm.controls.password;
    return pwd.invalid && pwd.dirty;
  }

  isPasswordConfirmInvalid() {
    const pwdConfirm = this.signUpForm.controls.passwordConfirm;
    const isPwdConfirmFilled = pwdConfirm.dirty || pwdConfirm.touched;
    return this.signUpForm.hasError('passwordNotMatch') && isPwdConfirmFilled;
  }

  async onSubmit() {
    if (this.signUpForm.invalid) {
      this._toastService.add({
        summary: 'Dados inválidos',
        detail: 'Preencha todos os campos obrigatórios e tente novamente',
        severity: 'warn',
      });
      this.signUpForm.markAllAsTouched();
      this.signUpForm.markAllAsDirty();
      return;
    }

    try {
      const data = this.signUpForm.getRawValue();

      const { user } = await this._authService.createAccountAndSigIn({
        email: data.email,
        name: data.name,
        password: data.password,
      });

      if (!user) throw new Error('Sign-up error');

      void this._router.navigate([APP_PATHS.coach.dashboard], { replaceUrl: true });
    } catch (err: unknown) {
      const errorMessage = this._authService.mapErrorMessage(err);
      this._toastService.add({
        summary: 'Ops...',
        detail: errorMessage,
        severity: 'error',
      });
    }
  }

  private _passwordConfirmValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const pwd = group.get('password') as AbstractControl<string>;
      const pwdConfirm = group.get('passwordConfirm') as AbstractControl<string>;

      if (!pwdConfirm) return null;

      const isInvalid = pwd.value !== pwdConfirm.value;

      return isInvalid ? { passwordNotMatch: true } : null;
    };
  }
}
