import { IAthlete } from '@/models/IAthlete';
import { IAuthenticatedUser } from '@/models/IUserData';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DataViewModule } from 'primeng/dataview';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { DashboardFacade } from '../../services/dashboard-facade';
import { AddAthleteBanner } from './components/add-athlete-banner/add-athlete-banner';

@Component({
  imports: [
    ButtonDirective,
    SidebarModule,
    ToastModule,
    TooltipModule,
    CardModule,
    DataViewModule,
    AddAthleteBanner,
    UserAvatar,
  ],
  providers: [MessageService],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly _toastService = inject(MessageService);
  private readonly _dashboardFacade = inject(DashboardFacade);

  coachData: IAuthenticatedUser | undefined;

  readonly athletes = signal<IAthlete[]>([]);
  readonly amoutOfAthletes = computed(() => this.athletes().length);

  ngOnInit(): void {
    this._setProfileData();
    this._getAthletes();
  }

  private _setProfileData() {
    this.coachData = this._dashboardFacade.getCoachData();
  }

  private async _getAthletes() {
    try {
      console.log(this.coachData);
      const athletesList = await this._dashboardFacade.getAthletesList(this.coachData!.uid);
      console.log(athletesList);
      if (!athletesList) return;

      this.athletes.set(athletesList);
    } catch (error) {
      this._displayErrorMessage(
        'Não foi possível carregar os dados dos alunos. Tente novamente mais tarde!',
        error,
      );
    }
  }

  private _displayErrorMessage(message: string, error?: unknown) {
    console.error('[Dashboard] Error loading data', error);
    this._toastService.add({
      summary: 'Ops...',
      detail: message,
      severity: 'error',
    });
  }
}
