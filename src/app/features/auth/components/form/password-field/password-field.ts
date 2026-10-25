import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputPassword } from 'primeng/inputpassword';
import { InvalidFieldMessage } from '../invalid-field-message/invalid-field-message';

@Component({
  imports: [
    FloatLabel,
    IconField,
    InputIcon,
    InputPassword,
    InvalidFieldMessage,
    ReactiveFormsModule,
  ],
  selector: 'app-password-field',
  templateUrl: './password-field.html',
})
export class PasswordField {
  control = input.required<FormControl>();
  isInvalidField = input.required<boolean>();
}
