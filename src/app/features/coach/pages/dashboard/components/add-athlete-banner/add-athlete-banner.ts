import { Component, input, model } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { AddAthleteDialog } from '../add-athlete-dialog/add-athlete-dialog';

@Component({
  imports: [ButtonDirective, AddAthleteDialog],
  selector: 'app-add-athlete-banner',
  styleUrl: './add-athlete-banner.scss',
  templateUrl: './add-athlete-banner.html',
})
export class AddAthleteBanner {
  bannerTitle = input.required<string>();

  openAddAthleteDialog = model(false);

  toggleAddAthleteDialog() {
    this.openAddAthleteDialog.update((state) => !state);
  }
}
