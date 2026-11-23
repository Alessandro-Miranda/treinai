import { InvalidFieldMessage } from '@/shared/components/invalid-field-message/invalid-field-message';
import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputPasswordModule } from 'primeng/inputpassword';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ISignInForm, ISignInFormData } from '../../../../services/firebase-auth/models/IAuthForm';
import { PasswordField } from '../form/password-field/password-field';
import { TextField } from '../form/text-field/text-field';

@Component({
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    InputPasswordModule,
    IconFieldModule,
    InputIconModule,
    FloatLabelModule,
    DividerModule,
    ButtonModule,
    ToastModule,
    TextField,
    PasswordField,
    InvalidFieldMessage,
  ],
  providers: [MessageService],
  selector: 'app-sign-in-form',
  styleUrl: './sign-in-form.scss',
  templateUrl: './sign-in-form.html',
})
export class SignInForm {
  private readonly _fb = inject(FormBuilder);
  private readonly _toastService = inject(MessageService);

  readonly signInForm = this._fb.group<ISignInForm>({
    email: this._fb.nonNullable.control('', [Validators.required, Validators.email]),
    password: this._fb.nonNullable.control('', [Validators.required, Validators.minLength(8)]),
  });

  readonly signIn = output<ISignInFormData>();
  readonly signInWithGoogle = output<void>();
  readonly navigateToSignUp = output<void>();

  get email() {
    return this.signInForm.controls.email;
  }

  get password() {
    return this.signInForm.controls.password;
  }

  isEmailInvalid() {
    return this.email.dirty && this.email.invalid;
  }

  isPasswordInvalid() {
    return this.password.dirty && this.password.invalid;
  }

  onSubmit() {
    if (this.signInForm.invalid) {
      this._toastService.add({
        summary: 'Dados inválidos',
        detail: 'Preencha todos os campos obrigatórios e tente novamente',
        severity: 'warn',
      });
      this.signInForm.markAllAsDirty();
      this.signInForm.markAllAsTouched();
      return;
    }

    this.signIn.emit(this.signInForm.getRawValue());
  }

  onSignInWithGoogle() {
    this.signInWithGoogle.emit();
  }

  onNavigateToSignUp(): void {
    this.navigateToSignUp.emit();
  }
}
