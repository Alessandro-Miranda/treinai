import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AthleteList } from './athletes-list';

describe('AthleteList', () => {
  let component: AthleteList;
  let fixture: ComponentFixture<AthleteList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AthleteList],
    }).compileComponents();

    fixture = TestBed.createComponent(AthleteList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
