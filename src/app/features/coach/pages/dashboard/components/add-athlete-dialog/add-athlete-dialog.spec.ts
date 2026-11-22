import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddAthlete } from './add-athlete-dialog';

describe('AddAthlete', () => {
  let component: AddAthlete;
  let fixture: ComponentFixture<AddAthlete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAthlete],
    }).compileComponents();

    fixture = TestBed.createComponent(AddAthlete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
