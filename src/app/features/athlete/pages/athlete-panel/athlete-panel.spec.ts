import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AthletePanel } from './athlete-panel';

describe('AthletePanel', () => {
  let component: AthletePanel;
  let fixture: ComponentFixture<AthletePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AthletePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(AthletePanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
