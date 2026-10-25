import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-invalid-field-message',
  styleUrl: './invalid-field-message.scss',
  templateUrl: './invalid-field-message.html',
})
export class InvalidFieldMessage {
  showMessage = input(false);
  message = input('');
}
