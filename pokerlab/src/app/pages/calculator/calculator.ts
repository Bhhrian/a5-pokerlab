import { Component, signal } from '@angular/core';

import { Card } from '../../models/card';
import { PlayingCard } from '../../components/playing-card/playing-card';
import { CardSelector } from '../../components/card-selector/card-selector';

@Component({
  selector: 'app-calculator',
  imports: [PlayingCard, CardSelector],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss'
})
export class Calculator {
  heroCards = signal<Card[]>([]);
  boardCards = signal<Card[]>([]);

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