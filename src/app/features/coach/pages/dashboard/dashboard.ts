import { APP_PATHS } from '@/app.paths';
import { IUserData } from '@/models/IUserData';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { AthletesList } from '../../components/athletes-list/athletes-list';
import { AthletesListData } from '../../services/athletes-list-data/athletes-list-data';
import { Coach } from '../../services/coach/coach';
import { AddAthleteBanner } from './components/add-athlete-banner/add-athlete-banner';

@Component({
  imports: [
    ButtonDirective,
    SidebarModule,
    ToastModule,
    TooltipModule,
    CardModule,
    AddAthleteBanner,
    AthletesList,
  ],
  providers: [MessageService],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly _toastService = inject(MessageService);
  private readonly _athletesList = inject(AthletesListData);
  private readonly _coachService = inject(Coach);
  private readonly _router = inject(Router);

  coachData: IUserData | undefined;

  readonly athletes = signal<IUserData[]>([]);
  readonly amoutOfAthletes = computed(() => this.athletes().length);

  ngOnInit(): void {
    this._setProfileData();
    this._getAthletes();
  }

  private _setProfileData() {
    this.coachData = this._coachService.getCoachData();
  }

  private async _getAthletes() {
    try {
      const athletesList = await this._athletesList.getAthletesList(this.coachData!.uid);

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

  navigateToAtheletesList(): void {
    void this._router.navigate([APP_PATHS.coach.alunos]);
  }
}
