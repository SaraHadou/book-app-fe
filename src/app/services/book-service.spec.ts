import { TestBed } from '@angular/core/testing';

import { JsonBookService } from './book-service';

describe('JsonBooks', () => {
  let service: JsonBookService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JsonBookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
