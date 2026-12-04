import { TestBed } from '@angular/core/testing';

import {
  describe,
  it,
  expect,
  beforeEach
} from 'vitest';

import { Simulation } from './simulation';
import { Card, createDeck } from '../models/card';

describe('Simulation', () => {

  let simulation: Simulation;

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
    TestBed.configureTestingModule({});

    simulation = TestBed.inject(Simulation);
  });

  it('should be created', () => {
    expect(simulation).toBeTruthy();
  });

  it('should create a deck of 52 unique cards', () => {

    expect(deck.length).toBe(52);

    expect(
      new Set(deck.map(card => card.id)).size
    ).toBe(52);
  });

  it('should complete the requested iterations', async () => {

    const result = await simulation.simulate({
      heroCards: cards('A-spades', 'K-hearts'),
      boardCards: [],
      opponents: 1,
      iterations: 100
    });

    expect(result.iterations).toBe(100);

    expect(
      result.wins + result.ties + result.losses
    ).toBe(100);
  });

  it('should return probabilities totaling 100 percent', async () => {

    const result = await simulation.simulate({
      heroCards: cards('A-spades', 'A-hearts'),
      boardCards: [],
      opponents: 2,
      iterations: 100
    });

    expect(
      result.winRate +
      result.tieRate +
      result.lossRate
    ).toBeCloseTo(100);

    expect(result.equity).toBeGreaterThanOrEqual(0);
    expect(result.equity).toBeLessThanOrEqual(100);
  });

  it('should always win with an unbeatable royal flush', async () => {

    const result = await simulation.simulate({
      heroCards: cards('A-spades', 'K-spades'),

      boardCards: cards(
        'Q-spades',
        'J-spades',
        '10-spades',
        '2-hearts',
        '3-diamonds'
      ),

      opponents: 3,
      iterations: 100
    });

    expect(result.wins).toBe(100);
    expect(result.ties).toBe(0);
    expect(result.losses).toBe(0);
    expect(result.equity).toBe(100);
  });

  it('should split equity correctly with a royal flush on the board', async () => {

    const result = await simulation.simulate({
      heroCards: cards('2-hearts', '3-diamonds'),

      boardCards: cards(
        'A-spades',
        'K-spades',
        'Q-spades',
        'J-spades',
        '10-spades'
      ),

      opponents: 3,
      iterations: 100
    });

    expect(result.wins).toBe(0);
    expect(result.ties).toBe(100);
    expect(result.losses).toBe(0);

    expect(result.equity).toBeCloseTo(25);
  });

  it('should reject duplicate cards', async () => {

    await expect(
      simulation.simulate({
        heroCards: cards('A-spades', 'A-spades'),
        boardCards: [],
        opponents: 1,
        iterations: 100
      })
    ).rejects.toThrow('Duplicate cards');
  });

  it('should reject invalid board sizes', async () => {

    await expect(
      simulation.simulate({
        heroCards: cards('A-spades', 'K-hearts'),
        boardCards: cards('Q-diamonds'),
        opponents: 1,
        iterations: 100
      })
    ).rejects.toThrow();
  });

  it('should reject invalid opponent counts', async () => {

    await expect(
      simulation.simulate({
        heroCards: cards('A-spades', 'K-hearts'),
        boardCards: [],
        opponents: 0,
        iterations: 100
      })
    ).rejects.toThrow();
  });

  it('should reject invalid iteration counts', async () => {

    await expect(
      simulation.simulate({
        heroCards: cards('A-spades', 'K-hearts'),
        boardCards: [],
        opponents: 1,
        iterations: 0
      })
    ).rejects.toThrow();
  });

  it('should report simulation progress', async () => {

    const progress: number[] = [];

    await simulation.simulate({
      heroCards: cards('A-spades', 'K-hearts'),
      boardCards: [],
      opponents: 1,
      iterations: 200
    }, value => progress.push(value));

    expect(progress[0]).toBe(0);
    expect(progress[progress.length - 1]).toBe(100);
  });

  it('should record hand distribution for every trial', async () => {

    const result = await simulation.simulate({
      heroCards: cards('A-spades', 'K-hearts'),
      boardCards: [],
      opponents: 1,
      iterations: 100
    });

    const total = Object.values(
      result.handDistribution
    ).reduce((sum, count) => sum + count, 0);

    expect(total).toBe(100);
  });
});