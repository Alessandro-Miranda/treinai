import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { IAthlete } from '@/models/IAthlete';
import { IUserAvatar } from '@/models/IUserAvatar';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { signOut } from 'firebase/auth';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DataViewModule } from 'primeng/dataview';
import { Divider } from 'primeng/divider';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { AddAthleteBanner } from '../../components/add-athlete-banner/add-athlete-banner';
import { DashboardFacade } from '../../services/dashboard-facade';

interface IDashboardItems {
  label: string;
  icon: string;
  isActive?: boolean;
}

@Component({
  imports: [
    ButtonDirective,
    SidebarModule,
    Divider,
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
  private readonly _router = inject(Router);
  private readonly _dashboardFacade = inject(DashboardFacade);

  dashboardItems: IDashboardItems[] = [
    { label: 'Dashboard', icon: 'pi-home', isActive: true },
    { label: 'Alunos', icon: 'pi-users' },
  ];

  user: IUserAvatar | undefined = undefined;

  readonly athletes = signal<IAthlete[]>([]);
  readonly amoutOfAthletes = computed(() => this.athletes().length);

  ngOnInit(): void {
    this._setProfileData();
    this._getAthletes();
  }

  onSignOut() {
    signOut(auth)
      .then(() => {
        void this._router.navigate([APP_PATHS.coach.base, APP_PATHS.signIn]);
      })
      .catch((error) => {
        this._displayErrorMessage('Ocorreu um erro inesperado. Tente novamente!', error);
      });
  }

  private _setProfileData() {
    this.user = this._dashboardFacade.getProfileData();
  }

  private async _getAthletes() {
    try {
      const athletesList = await this._dashboardFacade.getAthletesList(this.user!.uid);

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
