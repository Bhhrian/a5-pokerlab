import { TestBed } from '@angular/core/testing';

import { PokerEngine } from './poker-engine';

describe('PokerEngine', () => {
  let service: PokerEngine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokerEngine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
