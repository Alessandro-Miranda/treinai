import { APP_PATHS } from '@/app.paths';
import { IAthleteInvitation } from '@/models/IAthlete';
import { ICoachAthleteBond } from '@/models/ICoachAthleteBond';
import { IUserData } from '@/models/IUserData';
import { FirebaseAuth } from '@/services/firebase-auth/firebase-auth';
import { ISignUpForm } from '@/services/firebase-auth/models/IAuthForm';
import { Firestore } from '@/services/firestore/firestore';
import { InvalidFieldMessage } from '@/shared/components/invalid-field-message/invalid-field-message';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { Divider } from 'primeng/divider';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputPassword } from 'primeng/inputpassword';
import { InputText } from 'primeng/inputtext';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  imports: [
    ButtonDirective,
    Divider,
    IconField,
    InputIcon,
    InputPassword,
    InputText,
    InvalidFieldMessage,
    ReactiveFormsModule,
    ProgressSpinner,
    UserAvatar,
  ],
  providers: [MessageService],
  selector: 'app-invite',
  styleUrl: './invite.scss',
  templateUrl: './invite.html',
})
export class Invite implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _firestore = inject(Firestore);
  private readonly _auth = inject(FirebaseAuth);
  private readonly _toast = inject(MessageService);
  private readonly _router = inject(Router);

  readonly inviteForm = this._fb.group<ISignUpForm>(
    {
      name: this._fb.nonNullable.control('Mariana Costa', [
        Validators.required,
        Validators.minLength(3),
      ]),
      email: this._fb.nonNullable.control('mariana.costa@email.com', [
        Validators.required,
        Validators.email,
      ]),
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

  private _inviteId!: string;

  inviteDetail: IAthleteInvitation | undefined;
  coachDetail: IUserData | undefined;
  isInviteLoading = signal(false);

  ngOnInit(): void {
    this._inviteId = this._activatedRoute.snapshot.paramMap.get('inviteId') as string;
    this._detailInvite();
  }

  get name() {
    return this.inviteForm.controls.name;
  }

  get email() {
    return this.inviteForm.controls.email;
  }

  get password() {
    return this.inviteForm.controls.password;
  }

  get passwordConfirm() {
    return this.inviteForm.controls.passwordConfirm;
  }

  isNameInvalid() {
    return this.name.invalid && (this.name.dirty || this.name.touched);
  }

  isEmailInvalid() {
    return this.email.invalid && (this.email.dirty || this.email.touched);
  }

  isPasswordInvalid() {
    return this.password.invalid && (this.password.dirty || this.password.touched);
  }

  isPasswordConfirmInvalid() {
    const hasBeenInteractedWith = this.passwordConfirm.dirty || this.passwordConfirm.touched;

    return (
      hasBeenInteractedWith &&
      (this.passwordConfirm.invalid || this.inviteForm.hasError('passwordNotMatch'))
    );
  }

  async onSubmit(): Promise<void> {
    if (this.inviteForm.invalid) {
      this.inviteForm.markAllAsTouched();
      this.inviteForm.markAllAsDirty();
      return;
    }

    try {
      const { email, name, password } = this.inviteForm.getRawValue();
      const { user: athlete } = await this._auth.createAccountAndSigIn({
        email,
        name,
        password,
        role: 'athlete',
      });

      await Promise.all([
        this._updateInvitationStatus(athlete.uid),
        this._buildBondAthleteCoach(athlete.uid),
      ]);

      void this._router.navigate([APP_PATHS.athlete.painel]);
    } catch (err: unknown) {
      console.error('[Accept Invite] Erro ao aceitar convite: ', err);
      this._toast.add({
        summary: 'Ops...',
        detail:
          'Ocorreu um erro ao tentar finalizar o cadastro. Por favor, tente novamente mais tarde!',
        severity: 'error',
      });
    }
  }

  private _passwordConfirmValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const password = group.get('password') as AbstractControl<string>;
      const passwordConfirm = group.get('passwordConfirm') as AbstractControl<string>;

      if (!passwordConfirm.value) return null;

      return password.value === passwordConfirm.value ? null : { passwordNotMatch: true };
    };
  }

  private async _detailInvite() {
    try {
      this.isInviteLoading.set(true);
      const details = await this._getInviteDetail();

      if (!details) return;

      this.inviteDetail = details;
      this.coachDetail = await this._getCoachDetail();
      this._preFillInviteForm();
    } catch (err: unknown) {
      console.error('[Invite Detail] Erro obtendo dados do convite: ', err);
      this._toast.add({
        summary: 'Ops...',
        detail:
          'Ocorreu um erro inesperado ao tentar obter os dados do convite. Por favor, tente novamente mais tarde',
        severity: 'error',
      });
    } finally {
      this.isInviteLoading.set(false);
    }
  }

  private _getInviteDetail() {
    return this._firestore.findOne<IAthleteInvitation>({
      collection: 'invitations',
      queryParams: {
        fieldPath: '__name__',
        operator: '==',
        value: this._inviteId,
      },
    });
  }

  private _getCoachDetail() {
    return this._firestore.findOne<IUserData>({
      collection: 'users',
      queryParams: {
        fieldPath: '__name__',
        operator: '==',
        value: this.inviteDetail!.coachId,
      },
    });
  }

  private _preFillInviteForm() {
    const { email, name } = this.inviteDetail as IAthleteInvitation;
    this.inviteForm.patchValue({ email, name });
  }

  private _updateInvitationStatus(athleteId: string) {
    return this._firestore.update<Pick<IAthleteInvitation, 'status' | 'athleteId'>>({
      collection: 'invitations',
      documentId: this._inviteId,
      data: {
        status: 'accepted',
        athleteId,
      },
    });
  }

  private _buildBondAthleteCoach(athleteId: string) {
    return this._firestore.addDocument<ICoachAthleteBond>({
      collection: 'coach_athlete_bond',
      data: {
        athleteId,
        coachId: this.coachDetail!.uid,
      },
    });
  }
}
