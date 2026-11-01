import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddAthleteBanner } from './add-athlete-banner';

describe('AddAthleteBanner', () => {
  let component: AddAthleteBanner;
  let fixture: ComponentFixture<AddAthleteBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAthleteBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(AddAthleteBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
