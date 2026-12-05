import { IUserData, UserRole } from '@/models/IUserData';
import { UserAvatarUtils } from '@/shared/utils/user-avatar';
import { Component, computed, input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  imports: [SkeletonModule, AvatarModule],
  selector: 'app-user-avatar',
  styleUrl: './user-avatar.scss',
  templateUrl: './user-avatar.html',
})
export class UserAvatar {
  readonly avatarData = input<IUserData | undefined>();
  readonly avatarLabel = computed(() =>
    UserAvatarUtils.createNameLabel(this.avatarData()?.name ?? ''),
  );
  readonly avatarRole = computed(() =>
    this.avatarData()?.role === UserRole.COACH ? 'Professor' : 'Aluno',
  );
}
