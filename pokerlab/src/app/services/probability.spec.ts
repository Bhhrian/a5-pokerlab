import {
  describe,
  it,
  expect,
  beforeEach
} from 'vitest';

import { Probability } from './probability';

describe('Probability', () => {

  let service: Probability;

  beforeEach(() => {
    service = new Probability();
  });

  it('should calculate flush draw probability on the flop', () => {

    const result =
      service.calculateDrawingProbability(9, 'flop');

    expect(result.nextCard).toBeCloseTo(19.1489, 3);
    expect(result.byRiver).toBeCloseTo(34.9676, 3);
  });

  it('should calculate flush draw probability on the turn', () => {

    const result =
      service.calculateDrawingProbability(9, 'turn');

    expect(result.nextCard).toBeCloseTo(19.5652, 3);
    expect(result.byRiver).toBeCloseTo(19.5652, 3);
  });

  it('should calculate an open-ended straight draw', () => {

    const result =
      service.calculateDrawingProbability(8, 'flop');

    expect(result.byRiver).toBeCloseTo(31.4524, 3);
  });

  it('should calculate a gutshot straight draw', () => {

    const result =
      service.calculateDrawingProbability(4, 'flop');

    expect(result.byRiver).toBeCloseTo(16.4662, 3);
  });

  it('should calculate zero probability for zero outs', () => {

    const result =
      service.calculateDrawingProbability(0, 'flop');

    expect(result.nextCard).toBe(0);
    expect(result.byRiver).toBe(0);
  });

  it('should calculate certainty when all cards are outs', () => {

    const result =
      service.calculateDrawingProbability(47, 'flop');

    expect(result.nextCard).toBe(100);
    expect(result.byRiver).toBe(100);
  });

  it('should calculate the rule of four', () => {

    const result =
      service.calculateDrawingProbability(9, 'flop');

    expect(result.ruleEstimate).toBe(36);

    expect(result.approximationError)
      .toBeCloseTo(1.0324, 3);
  });

  it('should calculate the rule of two', () => {

    const result =
      service.calculateDrawingProbability(9, 'turn');

    expect(result.ruleEstimate).toBe(18);
  });

  it('should reject negative outs', () => {

    expect(() =>
      service.calculateDrawingProbability(-1, 'flop')
    ).toThrow();
  });

  it('should reject excessive outs', () => {

    expect(() =>
      service.calculateDrawingProbability(48, 'flop')
    ).toThrow();
  });

  it('should calculate pot odds correctly', () => {

    const result =
      service.calculatePotOdds(100, 25);

    expect(result.requiredEquity).toBe(20);
    expect(result.rewardToRisk).toBe(4);
    expect(result.finalPot).toBe(125);
  });

  it('should reject a zero call amount', () => {

    expect(() =>
      service.calculatePotOdds(100, 0)
    ).toThrow();
  });

  it('should reject a negative pot size', () => {

    expect(() =>
      service.calculatePotOdds(-100, 25)
    ).toThrow();
  });

  it('should reject non-finite inputs', () => {

    expect(() =>
      service.calculatePotOdds(NaN, 25)
    ).toThrow();
  });

});