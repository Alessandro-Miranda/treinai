export class UserAvatarUtils {
  public static createNameLabel(name: string | null): string {
    if (!name) return '';

    const parts = name.split(' ');

    const initials = parts.shift()!.charAt(0) + parts.shift()!.charAt(0);

    return initials.toUpperCase();
  }
}
