import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputPassword } from 'primeng/inputpassword';

@Component({
  imports: [FloatLabel, IconField, InputIcon, InputPassword, ReactiveFormsModule],
  selector: 'app-password-field',
  templateUrl: './password-field.html',
})
export class PasswordField {
  label = input('Senha');
  id = input('password');
  control = input.required<FormControl>();
  isInvalid = input.required<boolean>();
}
