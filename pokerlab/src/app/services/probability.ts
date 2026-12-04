import { Injectable } from '@angular/core';

export type DrawingStage = 'flop' | 'turn';

export interface DrawingProbability {
  outs: number;
  unseenCards: number;
  nextCard: number;
  byRiver: number;
  ruleEstimate: number;
  approximationError: number;
}

export interface PotOddsResult {
  potSize: number;
  callAmount: number;
  finalPot: number;
  requiredEquity: number;
  rewardToRisk: number;
}

@Injectable({
  providedIn: 'root'
})
export class Probability {

  calculateDrawingProbability(
    outs: number,
    stage: DrawingStage
  ): DrawingProbability {

    const unseenCards = stage === 'flop' ? 47 : 46;

    if (
      !Number.isInteger(outs) ||
      outs < 0 ||
      outs > unseenCards
    ) {
      throw new Error('Invalid number of outs.');
    }

    const nextCard =
      (outs / unseenCards) * 100;

    let byRiver = nextCard;

    if (stage === 'flop') {

      const misses = unseenCards - outs;

      const missBoth =
        misses < 2
          ? 0
          : (misses / unseenCards) *
            ((misses - 1) / (unseenCards - 1));

      byRiver = (1 - missBoth) * 100;
    }

    const ruleEstimate =
      outs * (stage === 'flop' ? 4 : 2);

    return {
      outs,
      unseenCards,
      nextCard,
      byRiver,
      ruleEstimate,
      approximationError:
        Math.abs(ruleEstimate - byRiver)
    };
  }

  calculatePotOdds(
    potSize: number,
    callAmount: number
  ): PotOddsResult {

    if (
      !Number.isFinite(potSize) ||
      !Number.isFinite(callAmount) ||
      potSize < 0 ||
      callAmount <= 0
    ) {
      throw new Error(
        'Enter a valid pot size and positive call amount.'
      );
    }

    const finalPot = potSize + callAmount;

    return {
      potSize,
      callAmount,
      finalPot,
      requiredEquity:
        (callAmount / finalPot) * 100,
      rewardToRisk:
        potSize / callAmount
    };
  }
}