import { TestBed } from '@angular/core/testing';

import { Bderegisterservice } from './bderegisterservice';

describe('Bderegisterservice', () => {
  let service: Bderegisterservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bderegisterservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
