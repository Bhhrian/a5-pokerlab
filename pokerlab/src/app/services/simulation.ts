import { Injectable, inject } from '@angular/core';

import { Card, createDeck } from '../models/card';

import {
  SimulationConfig,
  SimulationResult
} from '../models/analysis';

import { PokerEngine } from './poker-engine';

@Injectable({
  providedIn: 'root'
})
export class Simulation {

  private readonly pokerEngine = inject(PokerEngine);

  async simulate(
    config: SimulationConfig,
    onProgress?: (progress: number) => void
  ): Promise<SimulationResult> {

    this.validateConfig(config);

    const heroCards = [...config.heroCards];
    const boardCards = [...config.boardCards];
    const opponents = config.opponents;
    const iterations = config.iterations;

    const startTime = performance.now();

    const knownCards = [
      ...heroCards,
      ...boardCards
    ];

    const knownIds = new Set(
      knownCards.map(card => card.id)
    );

    const remainingDeck = createDeck().filter(
      card => !knownIds.has(card.id)
    );

    const missingBoardCards = 5 - boardCards.length;

    const cardsNeeded =
      missingBoardCards + opponents * 2;

    let wins = 0;
    let ties = 0;
    let losses = 0;

    let totalEquity = 0;

    const handDistribution: Record<string, number> = {};

    const batchSize = 100;

    onProgress?.(0);

    for (let trial = 0; trial < iterations; trial++) {

      const drawnCards = this.drawRandomCards(
        remainingDeck,
        cardsNeeded
      );

      const completedBoard = [
        ...boardCards,
        ...drawnCards.slice(0, missingBoardCards)
      ];

      const heroHand = this.pokerEngine.evaluateHand([
        ...heroCards,
        ...completedBoard
      ]);

      handDistribution[heroHand.name] =
        (handDistribution[heroHand.name] ?? 0) + 1;

      let highestScore = heroHand.score;
      let winners = 1;

      for (
        let opponent = 0;
        opponent < opponents;
        opponent++
      ) {

        const offset =
          missingBoardCards + opponent * 2;

        const opponentCards = drawnCards.slice(
          offset,
          offset + 2
        );

        const opponentHand =
          this.pokerEngine.evaluateHand([
            ...opponentCards,
            ...completedBoard
          ]);

        if (opponentHand.score > highestScore) {

          highestScore = opponentHand.score;
          winners = 1;

        } else if (
          opponentHand.score === highestScore
        ) {

          winners++;

        }
      }

      if (heroHand.score < highestScore) {

        losses++;

      } else if (winners === 1) {

        wins++;
        totalEquity += 1;

      } else {

        ties++;
        totalEquity += 1 / winners;

      }

      if (
        (trial + 1) % batchSize === 0 ||
        trial + 1 === iterations
      ) {

        onProgress?.(
          ((trial + 1) / iterations) * 100
        );

        // Yield control to the browser so the
        // interface can update during simulation.
        await new Promise<void>(resolve => {
          setTimeout(resolve, 0);
        });
      }
    }

    return {
      iterations,

      wins,
      ties,
      losses,

      winRate: (wins / iterations) * 100,
      tieRate: (ties / iterations) * 100,
      lossRate: (losses / iterations) * 100,

      equity: (totalEquity / iterations) * 100,

      executionTime: performance.now() - startTime,

      handDistribution
    };
  }

  private drawRandomCards(
    deck: Card[],
    count: number
  ): Card[] {

    const shuffled = [...deck];

    // Partial Fisher-Yates shuffle
    for (let i = 0; i < count; i++) {

      const randomIndex =
        i + Math.floor(
          Math.random() * (shuffled.length - i)
        );

      [shuffled[i], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[i]
      ];
    }

    return shuffled.slice(0, count);
  }

  private validateConfig(
    config: SimulationConfig
  ): void {

    if (config.heroCards.length !== 2) {
      throw new Error(
        'Exactly two hole cards are required.'
      );
    }

    if (![0, 3, 4, 5].includes(config.boardCards.length)) {
      throw new Error(
        'Select 0, 3, 4, or 5 community cards.'
      );
    }

    if (
      !Number.isInteger(config.opponents) ||
      config.opponents < 1 ||
      config.opponents > 8
    ) {
      throw new Error(
        'Select between 1 and 8 opponents.'
      );
    }

    if (
      !Number.isInteger(config.iterations) ||
      config.iterations < 1 ||
      config.iterations > 50000
    ) {
      throw new Error(
        'Iterations must be between 1 and 50,000.'
      );
    }

    const allCards = [
      ...config.heroCards,
      ...config.boardCards
    ];

    const validIds = new Set(
      createDeck().map(card => card.id)
    );

    if (allCards.some(card => !validIds.has(card.id))) {
      throw new Error('Invalid card detected.');
    }

    const uniqueIds = new Set(
      allCards.map(card => card.id)
    );

    if (uniqueIds.size !== allCards.length) {
      throw new Error(
        'Duplicate cards are not allowed.'
      );
    }
  }
}