import { Component, input } from '@angular/core';
import { ButtonDirective } from 'primeng/button';

@Component({
  imports: [ButtonDirective],
  selector: 'app-add-athlete-banner',
  styleUrl: './add-athlete-banner.scss',
  templateUrl: './add-athlete-banner.html',
})
export class AddAthleteBanner {
  title = input.required<string>();
}
