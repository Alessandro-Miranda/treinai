import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { IUserData } from '@/models/IUserData';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { signOut } from 'firebase/auth';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { Divider } from 'primeng/divider';
import { DrawerModule } from 'primeng/drawer';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { Coach } from '../../services/coach/coach';

interface IDashboardItems {
  label: string;
  icon: string;
  href: string;
}

@Component({
  imports: [
    DrawerModule,
    Tooltip,
    Divider,
    UserAvatar,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    Toast,
    ButtonDirective,
  ],
  providers: [MessageService],
  selector: 'app-coach-panel',
  styleUrl: './coach-panel.scss',
  templateUrl: './coach-panel.html',
})
export class CoachPanel implements OnInit {
  private readonly _toastService = inject(MessageService);
  private readonly _router = inject(Router);
  private readonly _coachService = inject(Coach);

  coach: IUserData | undefined = undefined;

  readonly drawerVisible = signal(true);
  readonly dashBoardItems = signal<IDashboardItems[]>([
    { label: 'Dashboard', icon: 'pi-home', href: APP_PATHS.coach.dashboard },
    { label: 'Alunos', icon: 'pi-users', href: APP_PATHS.coach.alunos },
  ]);

  ngOnInit(): void {
    this._getCoachData();
  }

  private _getCoachData() {
    this.coach = this._coachService.getCoachData();
  }

  onSignOut() {
    signOut(auth)
      .then(() => {
        void this._router.navigate([APP_PATHS.coach.base, APP_PATHS.signIn]);
      })
      .catch((error) => {
        console.error(error);
        this._toastService.add({
          summary: 'Ops...',
          detail: 'Ocorreu um erro inesperado. Tente novamente!',
          severity: 'error',
        });
      });
  }
}
