import { IUserData } from '@/models/IUserData';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, input } from '@angular/core';
import { DataViewModule } from 'primeng/dataview';
import { AddAthleteBanner } from '../../pages/dashboard/components/add-athlete-banner/add-athlete-banner';

@Component({
  imports: [AddAthleteBanner, UserAvatar, DataViewModule],
  selector: 'app-athlete-list',
  styleUrl: './athlete-list.scss',
  templateUrl: './athlete-list.html',
})
export class AthleteList {
  athletes = input.required<IUserData[]>();
}
