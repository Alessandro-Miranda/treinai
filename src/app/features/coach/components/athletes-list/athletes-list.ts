import { APP_PATHS } from '@/app.paths';
import { IUserData } from '@/models/IUserData';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { DataViewModule } from 'primeng/dataview';
import { AddAthleteBanner } from '../../pages/dashboard/components/add-athlete-banner/add-athlete-banner';

@Component({
  imports: [AddAthleteBanner, UserAvatar, DataViewModule],
  selector: 'app-athletes-list',
  styleUrl: './athletes-list.scss',
  templateUrl: './athletes-list.html',
})
export class AthletesList {
  private readonly _router = inject(Router);

  athletes = input.required<IUserData[]>();

  onSeeAthleteDetails(athleteId: string) {
    this._router.navigate([APP_PATHS.coach.alunos, athleteId]);
  }
}
