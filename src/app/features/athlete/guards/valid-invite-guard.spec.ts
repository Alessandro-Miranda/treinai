import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { validInviteGuard } from './valid-invite-guard';

describe('validInviteGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => validInviteGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
