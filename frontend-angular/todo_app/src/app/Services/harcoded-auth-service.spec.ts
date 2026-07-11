import { TestBed } from '@angular/core/testing';

import { HarcodedAuthService } from './harcoded-auth-service';

describe('HarcodedAuthService', () => {
  let service: HarcodedAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HarcodedAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
