import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CoachPanel } from './coach-panel';

describe('Panel', () => {
  let component: CoachPanel;
  let fixture: ComponentFixture<CoachPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoachPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(CoachPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
