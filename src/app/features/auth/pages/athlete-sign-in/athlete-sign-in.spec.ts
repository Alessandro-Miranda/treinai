import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AthleteSignIn } from './athlete-sign-in';

describe('AthleteSignIn', () => {
  let component: AthleteSignIn;
  let fixture: ComponentFixture<AthleteSignIn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AthleteSignIn],
    }).compileComponents();

    fixture = TestBed.createComponent(AthleteSignIn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
