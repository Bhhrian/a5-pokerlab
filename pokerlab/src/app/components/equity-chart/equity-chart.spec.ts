import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquityChart } from './equity-chart';

describe('EquityChart', () => {
  let component: EquityChart;
  let fixture: ComponentFixture<EquityChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquityChart],
    }).compileComponents();

    fixture = TestBed.createComponent(EquityChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
