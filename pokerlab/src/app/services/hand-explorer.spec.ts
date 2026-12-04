
import {
  describe,
  it,
  expect,
  beforeEach
} from 'vitest';

import { HandExplorer } from './hand-explorer';
import { PokerEngine } from './poker-engine';

describe('HandExplorer', () => {

  let service: HandExplorer;

  beforeEach(() => {
    service = new HandExplorer();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should create a 13 by 13 matrix', () => {

    const matrix = service.getStartingHandMatrix();

    expect(matrix.length).toBe(13);

    expect(
      matrix.every(row => row.length === 13)
    ).toBe(true);
  });

  it('should contain 169 starting hand classes', () => {

    const hands = service.getStartingHands();

    expect(hands.length).toBe(169);
  });

  it('should contain 169 unique hand labels', () => {

    const hands = service.getStartingHands();

    const labels = new Set(
      hands.map(hand => hand.label)
    );

    expect(labels.size).toBe(169);
  });

  it('should contain 13 pocket pair classes', () => {

    const pairs = service.getStartingHands()
      .filter(hand => hand.type === 'pair');

    expect(pairs.length).toBe(13);

    expect(
      pairs.every(hand => hand.combinations === 6)
    ).toBe(true);
  });

  it('should contain 78 suited hand classes', () => {

    const suited = service.getStartingHands()
      .filter(hand => hand.type === 'suited');

    expect(suited.length).toBe(78);

    expect(
      suited.every(hand => hand.combinations === 4)
    ).toBe(true);
  });

  it('should contain 78 offsuit hand classes', () => {

    const offsuit = service.getStartingHands()
      .filter(hand => hand.type === 'offsuit');

    expect(offsuit.length).toBe(78);

    expect(
      offsuit.every(hand => hand.combinations === 12)
    ).toBe(true);
  });

  it('should contain 1326 total combinations', () => {

    const total = service.getStartingHands()
      .reduce(
        (sum, hand) => sum + hand.combinations,
        0
      );

    expect(total).toBe(1326);
  });

  it('should have starting hand probabilities summing to 100', () => {

    const total = service.getStartingHands()
      .reduce(
        (sum, hand) => sum + hand.probability,
        0
      );

    expect(total).toBeCloseTo(100, 8);
  });

  it('should correctly represent pocket aces', () => {

    const hand = service.getStartingHandMatrix()[0][0];

    expect(hand.label).toBe('AA');
    expect(hand.type).toBe('pair');
    expect(hand.combinations).toBe(6);
    expect(hand.probability).toBeCloseTo(0.452489, 5);

    expect(hand.cards[0].rank).toBe('A');
    expect(hand.cards[1].rank).toBe('A');

    expect(hand.cards[0].suit)
      .not.toBe(hand.cards[1].suit);
  });

  it('should correctly represent ace king suited', () => {

    const hand = service.getStartingHandMatrix()[0][1];

    expect(hand.label).toBe('AKs');
    expect(hand.type).toBe('suited');
    expect(hand.combinations).toBe(4);

    expect(hand.cards[0].suit)
      .toBe(hand.cards[1].suit);
  });

  it('should correctly represent ace king offsuit', () => {

    const hand = service.getStartingHandMatrix()[1][0];

    expect(hand.label).toBe('AKo');
    expect(hand.type).toBe('offsuit');
    expect(hand.combinations).toBe(12);

    expect(hand.cards[0].suit)
      .not.toBe(hand.cards[1].suit);
  });

  it('should not contain duplicate cards within a starting hand', () => {

    const hands = service.getStartingHands();

    for (const hand of hands) {

      expect(hand.cards.length).toBe(2);

      expect(
        new Set(hand.cards.map(card => card.id)).size
      ).toBe(2);
    }
  });

  it('should contain all 10 hand ranking categories', () => {

    const rankings = service.getHandRankings();

    expect(rankings.length).toBe(10);
    expect(rankings[0].name).toBe('Royal Flush');
    expect(rankings[9].name).toBe('High Card');
  });

  it('should contain 2598960 five-card combinations', () => {

    const rankings = service.getHandRankings();

    const total = rankings.reduce(
      (sum, ranking) => sum + ranking.combinations,
      0
    );

    const probability = rankings.reduce(
      (sum, ranking) => sum + ranking.probability,
      0
    );

    expect(total).toBe(2598960);
    expect(probability).toBeCloseTo(100, 8);
  });

  it('should provide valid example cards for every ranking', () => {

    const engine = new PokerEngine();

    for (const ranking of service.getHandRankings()) {

      expect(ranking.cards.length).toBe(5);

      expect(
        new Set(ranking.cards.map(card => card.id)).size
      ).toBe(5);

      const result = engine.evaluateHand(ranking.cards);

      expect(result.name).toBe(ranking.name);
    }
  });

});
