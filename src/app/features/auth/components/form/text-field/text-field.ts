import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { InputText } from 'primeng/inputtext';

@Component({
  imports: [FloatLabel, InputText, ReactiveFormsModule],
  selector: 'app-text-field',
  templateUrl: './text-field.html',
})
export class TextField {
  label = input.required<string>();
  control = input.required<FormControl>();
  type = input.required<string>();
  id = input.required<string>();
  isInvalid = input.required<boolean>();
}
