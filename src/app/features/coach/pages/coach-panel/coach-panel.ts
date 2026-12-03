import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { IAuthenticatedUser } from '@/models/IUserData';
import { FirebaseAuth } from '@/services/firebase-auth/firebase-auth';
import { UserAvatar } from '@/shared/components/user-avatar/user-avatar';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { signOut } from 'firebase/auth';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { Divider } from 'primeng/divider';
import { DrawerModule } from 'primeng/drawer';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';

interface IDashboardItems {
  label: string;
  icon: string;
  href: string;
  isActive?: boolean;
}

@Component({
  imports: [DrawerModule, Tooltip, Divider, UserAvatar, RouterOutlet, Toast, ButtonDirective],
  providers: [MessageService],
  selector: 'app-coach-panel',
  styleUrl: './coach-panel.scss',
  templateUrl: './coach-panel.html',
})
export class CoachPanel implements OnInit {
  private readonly _toastService = inject(MessageService);
  private readonly _firebaseAuth = inject(FirebaseAuth);
  private readonly _router = inject(Router);

  coach: IAuthenticatedUser | undefined = undefined;
  drawerVisible = true;

  dashBoardItems = signal<IDashboardItems[]>([
    { label: 'Dashboard', icon: 'pi-home', href: APP_PATHS.coach.dashboard, isActive: true },
    { label: 'Alunos', icon: 'pi-users', href: APP_PATHS.coach.alunos },
  ]);

  ngOnInit(): void {
    this._getCoachData();
  }

  private _getCoachData() {
    this.coach = this._firebaseAuth.getCurrentUser();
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

  onNavigateTo(path: string) {
    this.dashBoardItems.update((items) =>
      items.map((item) => ({
        ...item,
        isActive: item.href === path,
      })),
    );

    void this._router.navigate([path]);
  }
}
