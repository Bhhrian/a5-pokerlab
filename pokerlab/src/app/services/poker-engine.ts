import { Injectable } from '@angular/core';

import { Card } from '../models/card';

import {
  HandCategory,
  HandEvaluation,
  HAND_NAMES
} from '../models/hand';

@Injectable({
  providedIn: 'root'
})
export class PokerEngine {

  evaluateHand(cards: Card[]): HandEvaluation {
    if (cards.length < 5 || cards.length > 7) {
      throw new Error(
        'Hand evaluation requires 5 to 7 cards.'
      );
    }

    if (new Set(cards.map(card => card.id)).size !== cards.length) {
      throw new Error('Duplicate cards are not allowed.');
    }

    const combinations = this.getCombinations(cards, 5);

    let best = this.evaluateFiveCards(combinations[0]);

    for (let i = 1; i < combinations.length; i++) {
      const current = this.evaluateFiveCards(combinations[i]);

      if (current.score > best.score) {
        best = current;
      }
    }

    return best;
  }

  private evaluateFiveCards(cards: Card[]): HandEvaluation {
    const sorted = [...cards].sort(
      (a, b) => b.value - a.value
    );

    const values = sorted.map(card => card.value);

    const isFlush = sorted.every(
      card => card.suit === sorted[0].suit
    );

    const straightHigh = this.getStraightHigh(values);

    const counts = new Map<number, number>();

    for (const value of values) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }

    const groups = [...counts.entries()].sort(
      (a, b) => b[1] - a[1] || b[0] - a[0]
    );

    // Royal Flush
    if (isFlush && straightHigh === 14) {
      return this.buildResult(
        HandCategory.RoyalFlush,
        [14],
        sorted
      );
    }

    // Straight Flush
    if (isFlush && straightHigh > 0) {
      return this.buildResult(
        HandCategory.StraightFlush,
        [straightHigh],
        sorted
      );
    }

    // Four of a Kind
    if (groups[0][1] === 4) {
      return this.buildResult(
        HandCategory.FourOfAKind,
        [groups[0][0], groups[1][0]],
        sorted
      );
    }

    // Full House
    if (groups[0][1] === 3 && groups[1][1] === 2) {
      return this.buildResult(
        HandCategory.FullHouse,
        [groups[0][0], groups[1][0]],
        sorted
      );
    }

    // Flush
    if (isFlush) {
      return this.buildResult(
        HandCategory.Flush,
        values,
        sorted
      );
    }

    // Straight
    if (straightHigh > 0) {
      return this.buildResult(
        HandCategory.Straight,
        [straightHigh],
        sorted
      );
    }

    // Three of a Kind
    if (groups[0][1] === 3) {
      const kickers = groups
        .filter(group => group[1] === 1)
        .map(group => group[0])
        .sort((a, b) => b - a);

      return this.buildResult(
        HandCategory.ThreeOfAKind,
        [groups[0][0], ...kickers],
        sorted
      );
    }

    // Two Pair
    if (groups[0][1] === 2 && groups[1][1] === 2) {
      return this.buildResult(
        HandCategory.TwoPair,
        [
          groups[0][0],
          groups[1][0],
          groups[2][0]
        ],
        sorted
      );
    }

    // One Pair
    if (groups[0][1] === 2) {
      const kickers = groups
        .filter(group => group[1] === 1)
        .map(group => group[0])
        .sort((a, b) => b - a);

      return this.buildResult(
        HandCategory.OnePair,
        [groups[0][0], ...kickers],
        sorted
      );
    }

    // High Card
    return this.buildResult(
      HandCategory.HighCard,
      values,
      sorted
    );
  }

  private getStraightHigh(values: number[]): number {
    const unique = [...new Set(values)].sort(
      (a, b) => b - a
    );

    if (unique.length !== 5) {
      return 0;
    }

    // Ace-low straight: A, 5, 4, 3, 2
    if (
      unique[0] === 14 &&
      unique[1] === 5 &&
      unique[2] === 4 &&
      unique[3] === 3 &&
      unique[4] === 2
    ) {
      return 5;
    }

    // Standard straight
    if (unique[0] - unique[4] === 4) {
      return unique[0];
    }

    return 0;
  }

  private buildResult(
    category: HandCategory,
    kickers: number[],
    cards: Card[]
  ): HandEvaluation {

    let score = category;

    for (let i = 0; i < 5; i++) {
      score = score * 15 + (kickers[i] ?? 0);
    }

    return {
      category,
      name: HAND_NAMES[category],
      score,
      kickers,
      bestCards: [...cards]
    };
  }

  private getCombinations(
    cards: Card[],
    size: number
  ): Card[][] {

    const result: Card[][] = [];

    const backtrack = (
      start: number,
      current: Card[]
    ): void => {

      if (current.length === size) {
        result.push([...current]);
        return;
      }

      const remaining = size - current.length;

      for (
        let i = start;
        i <= cards.length - remaining;
        i++
      ) {
        current.push(cards[i]);
        backtrack(i + 1, current);
        current.pop();
      }
    };

    backtrack(0, []);

    return result;
  }

  compareHands(
    first: HandEvaluation,
    second: HandEvaluation
  ): number {
    return Math.sign(first.score - second.score);
  }
}