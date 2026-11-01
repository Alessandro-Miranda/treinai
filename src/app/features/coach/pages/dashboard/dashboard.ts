import { APP_PATHS } from '@/app.paths';
import { auth } from '@/core/firebase/firebase.config';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { signOut } from 'firebase/auth';
import { MessageService } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DataViewModule } from 'primeng/dataview';
import { Divider } from 'primeng/divider';
import { SidebarModule } from 'primeng/sidebar';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { AddAthleteBanner } from '../../components/add-athlete-banner/add-athlete-banner';

interface IDashboardItems {
  label: string;
  icon: string;
  isActive?: boolean;
}

interface IUser {
  name: string;
  nameLabel: string;
  profilePicture?: string;
}

@Component({
  imports: [
    ButtonDirective,
    SidebarModule,
    AvatarModule,
    Divider,
    SkeletonModule,
    ToastModule,
    TooltipModule,
    CardModule,
    DataViewModule,
    AddAthleteBanner,
  ],
  providers: [MessageService],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly _toastService = inject(MessageService);
  private readonly _router = inject(Router);

  dashboardItems: IDashboardItems[] = [
    { label: 'Dashboard', icon: 'pi-home', isActive: true },
    { label: 'Alunos', icon: 'pi-users' },
  ];

  athletes = [];

  user: IUser | undefined = undefined;

  ngOnInit(): void {
    this._getUserData();
  }

  private _getUserData() {
    const user = auth.currentUser;

    if (!user) return;

    this.user = {
      name: user.displayName ?? '',
      nameLabel: this._createNameLabel(user.displayName),
      profilePicture: user.photoURL ?? '',
    };
  }

  private _createNameLabel(name: string | null) {
    if (!name) return '';

    const parts = name.split(' ');

    const initials = parts.shift()!.charAt(0) + parts.shift()!.charAt(0);

    return initials.toUpperCase();
  }

  onSignOut() {
    signOut(auth)
      .then(() => {
        void this._router.navigate([APP_PATHS.coach.base, APP_PATHS.signIn]);
      })
      .catch(() => {
        this._toastService.add({
          summary: 'Ops...',
          detail: 'Ocorreu um erro inesperado. Tente novamente!',
          severity: 'error',
        });
      });
  }
}
