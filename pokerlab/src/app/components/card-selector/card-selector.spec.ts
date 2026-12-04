import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardSelector } from './card-selector';

describe('CardSelector', () => {
  let component: CardSelector;
  let fixture: ComponentFixture<CardSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardSelector],
    }).compileComponents();

    fixture = TestBed.createComponent(CardSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
