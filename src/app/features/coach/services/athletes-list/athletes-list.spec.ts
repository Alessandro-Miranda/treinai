import { TestBed } from '@angular/core/testing';
import { AthletesList } from './athletes-list';

describe('AthletesList', () => {
  let service: AthletesList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AthletesList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
