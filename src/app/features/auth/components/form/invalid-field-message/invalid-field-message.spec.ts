import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InvalidFieldMessage } from './invalid-field-message';

describe('InvalidFieldMessage', () => {
  let component: InvalidFieldMessage;
  let fixture: ComponentFixture<InvalidFieldMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvalidFieldMessage],
    }).compileComponents();

    fixture = TestBed.createComponent(InvalidFieldMessage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
