
import { Injectable } from '@angular/core';

import { Card, Rank, createDeck } from '../models/card';

import {
  StartingHand,
  StartingHandType,
  HandRankingReference,
  TOTAL_STARTING_COMBINATIONS,
  TOTAL_FIVE_CARD_COMBINATIONS
} from '../models/starting-hand';

@Injectable({
  providedIn: 'root'
})
export class HandExplorer {

  private readonly deck = createDeck();

  readonly ranks: Rank[] = [
    'A', 'K', 'Q', 'J', '10', '9', '8',
    '7', '6', '5', '4', '3', '2'
  ];

  getStartingHandMatrix(): StartingHand[][] {
    return this.ranks.map((rowRank, rowIndex) =>
      this.ranks.map((columnRank, columnIndex) => {

        const type: StartingHandType =
          rowIndex === columnIndex
            ? 'pair'
            : rowIndex < columnIndex
              ? 'suited'
              : 'offsuit';

        const highRank =
          rowIndex <= columnIndex ? rowRank : columnRank;

        const lowRank =
          rowIndex <= columnIndex ? columnRank : rowRank;

        const highLabel = highRank === '10' ? 'T' : highRank;
        const lowLabel = lowRank === '10' ? 'T' : lowRank;

        const suffix =
          type === 'pair' ? '' :
          type === 'suited' ? 's' : 'o';

        const combinations =
          type === 'pair' ? 6 :
          type === 'suited' ? 4 : 12;

        const cards = this.getCards(
          `${highRank}-spades`,
          `${lowRank}-${type === 'suited' ? 'spades' : 'hearts'}`
        );

        return {
          label: `${highLabel}${lowLabel}${suffix}`,
          type,
          combinations,
          probability:
            combinations / TOTAL_STARTING_COMBINATIONS * 100,
          cards
        };
      })
    );
  }

  getStartingHands(): StartingHand[] {
    return this.getStartingHandMatrix().flat();
  }

  getHandRankings(): HandRankingReference[] {
    return [
      this.createRanking(
        1,
        'Royal Flush',
        'Ace-high straight with all five cards of the same suit.',
        4,
        ['A-spades', 'K-spades', 'Q-spades', 'J-spades', '10-spades']
      ),

      this.createRanking(
        2,
        'Straight Flush',
        'Five consecutive cards of the same suit, excluding royal flushes.',
        36,
        ['9-hearts', '8-hearts', '7-hearts', '6-hearts', '5-hearts']
      ),

      this.createRanking(
        3,
        'Four of a Kind',
        'Four cards of the same rank.',
        624,
        ['A-spades', 'A-hearts', 'A-diamonds', 'A-clubs', 'K-spades']
      ),

      this.createRanking(
        4,
        'Full House',
        'Three cards of one rank and two cards of another rank.',
        3744,
        ['K-spades', 'K-hearts', 'K-clubs', '7-spades', '7-hearts']
      ),

      this.createRanking(
        5,
        'Flush',
        'Five cards of the same suit that are not consecutive.',
        5108,
        ['A-clubs', 'J-clubs', '8-clubs', '5-clubs', '2-clubs']
      ),

      this.createRanking(
        6,
        'Straight',
        'Five consecutive cards that are not all of the same suit.',
        10200,
        ['9-spades', '8-hearts', '7-clubs', '6-diamonds', '5-spades']
      ),

      this.createRanking(
        7,
        'Three of a Kind',
        'Three cards of the same rank.',
        54912,
        ['Q-spades', 'Q-hearts', 'Q-clubs', '8-diamonds', '2-spades']
      ),

      this.createRanking(
        8,
        'Two Pair',
        'Two distinct pairs of cards.',
        123552,
        ['J-spades', 'J-hearts', '4-clubs', '4-diamonds', 'A-spades']
      ),

      this.createRanking(
        9,
        'One Pair',
        'Two cards of the same rank.',
        1098240,
        ['10-spades', '10-hearts', 'A-clubs', '7-diamonds', '3-spades']
      ),

      this.createRanking(
        10,
        'High Card',
        'A hand that does not qualify for any higher category.',
        1302540,
        ['A-spades', 'J-hearts', '8-clubs', '5-diamonds', '2-spades']
      )
    ];
  }

  private createRanking(
    rank: number,
    name: string,
    description: string,
    combinations: number,
    cardIds: string[]
  ): HandRankingReference {

    return {
      rank,
      name,
      description,
      combinations,
      probability:
        combinations / TOTAL_FIVE_CARD_COMBINATIONS * 100,
      cards: this.getCards(...cardIds)
    };
  }

  private getCards(...ids: string[]): Card[] {
    return ids.map(id => {
      const card = this.deck.find(card => card.id === id);

      if (!card) {
        throw new Error(`Invalid card ID: ${id}`);
      }

      return card;
    });
  }
}
