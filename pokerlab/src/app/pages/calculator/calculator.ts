import {
  Component,
  signal,
  computed,
  inject
} from '@angular/core';

import { Card } from '../../models/card';

import { PlayingCard } from '../../components/playing-card/playing-card';
import { CardSelector } from '../../components/card-selector/card-selector';

import { PokerEngine } from '../../services/poker-engine';

@Component({
  selector: 'app-calculator',
  imports: [PlayingCard, CardSelector],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss'
})
export class Calculator {

  private readonly pokerEngine = inject(PokerEngine);

  heroCards = signal<Card[]>([]);
  boardCards = signal<Card[]>([]);

  currentHand = computed(() => {
    const hero = this.heroCards();
    const board = this.boardCards();

    if (hero.length !== 2 || board.length < 3) {
      return null;
    }

    return this.pokerEngine.evaluateHand([
      ...hero,
      ...board
    ]);
  });

  updateHeroCards(cards: Card[]): void {
    this.heroCards.set(cards);
  }

  updateBoardCards(cards: Card[]): void {
    this.boardCards.set(cards);
  }

  resetAll(): void {
    this.heroCards.set([]);
    this.boardCards.set([]);
  }
}