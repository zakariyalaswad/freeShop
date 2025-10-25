import { TestBed } from '@angular/core/testing';

import { ServiceCats } from './service-cats';

describe('ServiceCats', () => {
  let service: ServiceCats;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceCats);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
