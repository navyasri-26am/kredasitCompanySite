import { TestBed } from '@angular/core/testing';

import { Heroimageservice } from './heroimageservice';

describe('Heroimageservice', () => {
  let service: Heroimageservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Heroimageservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
