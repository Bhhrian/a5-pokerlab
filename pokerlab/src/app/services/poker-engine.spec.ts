import { describe, it, expect, beforeEach } from 'vitest';

import { PokerEngine } from './poker-engine';
import { Card, createDeck } from '../models/card';
import { HandCategory } from '../models/hand';

describe('PokerEngine', () => {
  let engine: PokerEngine;

  const deck = createDeck();

  function cards(...ids: string[]): Card[] {
    return ids.map(id => {
      const card = deck.find(item => item.id === id);

      if (!card) {
        throw new Error(`Invalid card: ${id}`);
      }

      return card;
    });
  }

  beforeEach(() => {
    engine = new PokerEngine();
  });

  const testCases: {
    name: string;
    ids: string[];
    category: HandCategory;
  }[] = [
    {
      name: 'Royal Flush',
      ids: [
        'A-spades', 'K-spades', 'Q-spades',
        'J-spades', '10-spades'
      ],
      category: HandCategory.RoyalFlush
    },
    {
      name: 'Straight Flush',
      ids: [
        '9-hearts', '8-hearts', '7-hearts',
        '6-hearts', '5-hearts'
      ],
      category: HandCategory.StraightFlush
    },
    {
      name: 'Four of a Kind',
      ids: [
        'A-spades', 'A-hearts', 'A-diamonds',
        'A-clubs', 'K-spades'
      ],
      category: HandCategory.FourOfAKind
    },
    {
      name: 'Full House',
      ids: [
        'K-spades', 'K-hearts', 'K-diamonds',
        'Q-clubs', 'Q-spades'
      ],
      category: HandCategory.FullHouse
    },
    {
      name: 'Flush',
      ids: [
        'A-diamonds', 'J-diamonds', '8-diamonds',
        '5-diamonds', '2-diamonds'
      ],
      category: HandCategory.Flush
    },
    {
      name: 'Straight',
      ids: [
        '9-spades', '8-hearts', '7-diamonds',
        '6-clubs', '5-spades'
      ],
      category: HandCategory.Straight
    },
    {
      name: 'Three of a Kind',
      ids: [
        'Q-spades', 'Q-hearts', 'Q-diamonds',
        '8-clubs', '3-spades'
      ],
      category: HandCategory.ThreeOfAKind
    },
    {
      name: 'Two Pair',
      ids: [
        'A-spades', 'A-hearts', 'K-diamonds',
        'K-clubs', '7-spades'
      ],
      category: HandCategory.TwoPair
    },
    {
      name: 'One Pair',
      ids: [
        'J-spades', 'J-hearts', '9-diamonds',
        '6-clubs', '3-spades'
      ],
      category: HandCategory.OnePair
    },
    {
      name: 'High Card',
      ids: [
        'A-spades', 'J-hearts', '8-diamonds',
        '5-clubs', '2-spades'
      ],
      category: HandCategory.HighCard
    }
  ];

  for (const test of testCases) {
    it(`should recognize ${test.name}`, () => {
      const result = engine.evaluateHand(
        cards(...test.ids)
      );

      expect(result.category).toBe(test.category);
    });
  }

  it('should recognize an Ace-low straight', () => {
    const result = engine.evaluateHand(
      cards(
        'A-spades', '2-hearts', '3-diamonds',
        '4-clubs', '5-spades'
      )
    );

    expect(result.category).toBe(HandCategory.Straight);
    expect(result.kickers[0]).toBe(5);
  });

  it('should choose the best five cards out of seven', () => {
    const result = engine.evaluateHand(
      cards(
        'A-spades', 'K-spades', 'Q-spades',
        'J-spades', '10-spades',
        '2-hearts', '3-diamonds'
      )
    );

    expect(result.category).toBe(HandCategory.RoyalFlush);
    expect(result.bestCards.length).toBe(5);
  });

  it('should compare hands using kickers', () => {
    const first = engine.evaluateHand(
      cards(
        'A-spades', 'A-hearts', 'K-diamonds',
        '9-clubs', '4-spades'
      )
    );

    const second = engine.evaluateHand(
      cards(
        'A-diamonds', 'A-clubs', 'Q-hearts',
        '9-diamonds', '4-clubs'
      )
    );

    expect(engine.compareHands(first, second)).toBe(1);
  });

  it('should recognize equal hands', () => {
    const first = engine.evaluateHand(
      cards(
        'A-spades', 'A-hearts', 'K-diamonds',
        '9-clubs', '4-spades'
      )
    );

    const second = engine.evaluateHand(
      cards(
        'A-diamonds', 'A-clubs', 'K-hearts',
        '9-diamonds', '4-clubs'
      )
    );

    expect(engine.compareHands(first, second)).toBe(0);
  });

  it('should reject duplicate cards', () => {
    expect(() =>
      engine.evaluateHand(
        cards(
          'A-spades', 'A-spades', 'K-hearts',
          'Q-diamonds', 'J-clubs'
        )
      )
    ).toThrow();
  });

  it('should reject incomplete hands', () => {
    expect(() =>
      engine.evaluateHand(
        cards('A-spades', 'K-hearts')
      )
    ).toThrow();
  });
});