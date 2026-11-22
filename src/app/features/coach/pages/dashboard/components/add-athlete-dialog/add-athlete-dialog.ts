import { auth } from '@/core/firebase/firebase.config';
import { IAthleteInvitation } from '@/models/IAthleteInvitation';
import { Firestore } from '@/services/firestore/firestore';
import { Component, computed, inject, model, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { LabelModule } from 'primeng/label';
import { ProgressSpinner } from 'primeng/progressspinner';
import { Toast } from 'primeng/toast';

interface IAddAthleteForm {
  name: FormControl<string>;
  email: FormControl<string>;
}

@Component({
  imports: [
    DialogModule,
    LabelModule,
    InputText,
    ButtonDirective,
    ReactiveFormsModule,
    ProgressSpinner,
    Toast,
  ],
  providers: [MessageService],
  selector: 'app-add-athlete-dialog',
  styleUrl: './add-athlete-dialog.scss',
  templateUrl: './add-athlete-dialog.html',
})
export class AddAthleteDialog {
  private readonly _fb = inject(FormBuilder);
  private readonly _firestore = inject(Firestore);
  private readonly _toast = inject(MessageService);

  readonly addAthleteForm = this._fb.group<IAddAthleteForm>({
    name: this._fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    email: this._fb.nonNullable.control('', [Validators.required, Validators.email]),
  });

  readonly isOpen = model(false);
  readonly isSubmitting = signal(false);
  readonly isSuccessDialogOpen = signal(false);
  readonly invitationId = signal<string | null>(null);
  readonly invitationUrl = computed(() => this._createInvitationUrl());
  readonly whatsAppUrl = computed(() => this._createWhatsAppInvitationUrl());

  get form() {
    return this.addAthleteForm;
  }

  isNameInvalid() {
    const name = this.form.controls.name;

    return name.invalid && (name.dirty || name.touched);
  }

  isEmailInvalid() {
    const email = this.form.controls.email;
    return email.invalid && (email.dirty || email.touched);
  }

  async addAthlete(): Promise<void> {
    if (this.isSubmitting()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    try {
      const { email, name } = this.form.getRawValue();
      const normalizedEmail = email.trim().toLowerCase();

      if (await this._isUserAlreadyRegistered(normalizedEmail)) {
        this._showAlreadyRegisteredMessage();
        return;
      }

      const coachId = this._getCoachId();

      if (await this._hasInvitationForCoachAndEmail(normalizedEmail, coachId)) {
        this._showExistingInvitationMessage();
        return;
      }

      const invitationId = await this._createInvitation({
        email: normalizedEmail,
        name: name.trim(),
        coachId,
      });

      this.invitationId.set(invitationId);
      this.form.reset();
      this.isOpen.set(false);
      this.isSuccessDialogOpen.set(true);
    } catch (err: unknown) {
      console.error('[Add athlete] error:', err);
      this._toast.add({
        summary: 'Ops...',
        detail: 'Ocorreu um erro inesperado. Por favor, tente novamente mais tarde!',
        severity: 'error',
      });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  async copyInvitationLink(): Promise<void> {
    const invitationUrl = this.invitationUrl();

    if (!invitationUrl) return;

    if (!navigator.clipboard) {
      this._toast.add({
        summary: 'Não foi possível copiar',
        detail: 'A área de transferência não está disponível neste navegador.',
        severity: 'error',
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(invitationUrl);
      this._toast.add({
        summary: 'Link copiado',
        detail: 'O link do convite foi copiado para a área de transferência.',
        severity: 'success',
      });
    } catch (err: unknown) {
      console.error('[Add athlete] error copying invitation link:', err);
      this._toast.add({
        summary: 'Não foi possível copiar',
        detail: 'Tente novamente ou copie o link manualmente.',
        severity: 'error',
      });
    }
  }

  private async _isUserAlreadyRegistered(email: string): Promise<boolean> {
    const user = await this._firestore.findOne<{ email: string }>({
      collection: 'users',
      queryParams: {
        fieldPath: 'email',
        operator: '==',
        value: email,
      },
    });

    return user !== undefined;
  }

  private _createInvitation(
    invitation: Pick<IAthleteInvitation, 'email' | 'name' | 'coachId'>,
  ): Promise<string> {
    return this._firestore.addDocument<IAthleteInvitation>({
      collection: 'invitations',
      data: {
        ...invitation,
        status: 'pending',
      },
    });
  }

  private async _hasInvitationForCoachAndEmail(email: string, coachId: string): Promise<boolean> {
    const invitation = await this._firestore.findOne<IAthleteInvitation>({
      collection: 'invitations',
      queryParams: [
        {
          fieldPath: 'email',
          operator: '==',
          value: email,
        },
        {
          fieldPath: 'coachId',
          operator: '==',
          value: coachId,
        },
      ],
    });

    return invitation !== undefined;
  }

  private _createInvitationUrl() {
    const invitationId = this.invitationId();

    if (!invitationId) return '';

    return `${window.location.origin}/aluno/invite/${encodeURIComponent(invitationId)}`;
  }

  private _createWhatsAppInvitationUrl() {
    const invitationUrl = this.invitationUrl();

    if (!invitationUrl) return '';

    const message = `Olá! Seu convite para participar do Treinaí foi criado. Acesse por este link: ${invitationUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  private _getCoachId(): string {
    const coachId = auth.currentUser?.uid;

    if (!coachId) throw new Error('Cannot create an invitation without an authenticated coach.');

    return coachId;
  }

  private _showAlreadyRegisteredMessage(): void {
    this._toast.add({
      summary: 'Aluno já cadastrado',
      detail: 'Já existe um usuário cadastrado com este e-mail.',
      severity: 'warn',
    });
  }

  private _showExistingInvitationMessage(): void {
    this._toast.add({
      summary: 'Convite já criado',
      detail: 'Este aluno já possui um convite criado por você.',
      severity: 'warn',
    });
  }
}
