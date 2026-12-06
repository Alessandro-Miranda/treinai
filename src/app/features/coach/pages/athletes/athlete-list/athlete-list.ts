import { APP_PATHS } from '@/app.paths';
import { IUserData } from '@/models/IUserData';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { ProgressSpinner } from 'primeng/progressspinner';
import { Toast } from 'primeng/toast';
import { AthletesList } from '../../../components/athletes-list/athletes-list';
import { AthletesListData } from '../../../services/athletes-list-data/athletes-list-data';
import { Coach } from '../../../services/coach/coach';

@Component({
  imports: [AthletesList, ButtonDirective, ProgressSpinner, RouterLink, Toast],
  providers: [MessageService],
  selector: 'app-athlete-list',
  styleUrl: './athlete-list.scss',
  templateUrl: './athlete-list.html',
})
export class AthleteList implements OnInit {
  private readonly _athletesListService = inject(AthletesListData);
  private readonly _coachService = inject(Coach);
  private readonly _toast = inject(MessageService);

  readonly dashboardRoute = APP_PATHS.coach.dashboard;
  readonly athletes = signal<IUserData[]>([]);
  readonly isLoading = signal(true);

  ngOnInit(): void {
    void this._loadAthletes();
  }

  private async _loadAthletes(): Promise<void> {
    const coach = this._coachService.getCoachData();

    if (!coach) {
      this._showLoadError(new Error('Coach profile is not available.'));
      this.isLoading.set(false);
      return;
    }

    try {
      const athletes = await this._athletesListService.getAthletesList(coach.uid);
      this.athletes.set(athletes ?? []);
    } catch (error: unknown) {
      this._showLoadError(error);
    } finally {
      this.isLoading.set(false);
    }
  }

  private _showLoadError(error: unknown): void {
    console.error('[AthletesList] Error loading athletes', error);
    this._toast.add({
      summary: 'Ops...',
      detail: 'Não foi possível carregar os dados dos alunos. Tente novamente mais tarde!',
      severity: 'error',
    });
  }
}
