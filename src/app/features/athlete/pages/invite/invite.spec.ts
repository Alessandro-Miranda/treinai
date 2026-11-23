import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Firestore } from '@/services/firestore/firestore';
import { Invite } from './invite';

describe('Invite', () => {
  let component: Invite;
  let fixture: ComponentFixture<Invite>;
  let firestoreMock: { getDocument: () => Promise<undefined> };

  beforeEach(async () => {
    firestoreMock = { getDocument: async () => undefined };

    await TestBed.configureTestingModule({
      imports: [Invite],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => 'missing-invite' } } },
        },
        { provide: Firestore, useValue: firestoreMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Invite);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows an error and does not expose the signup form when invite data is unavailable', () => {
    expect(fixture.nativeElement.textContent).toContain('Não foi possível carregar o convite');
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });
});
