import {
  Component,
  input,
  output
} from '@angular/core';

import {
  Card,
  Suit,
  SUITS,
  createDeck,
  getCardLabel
} from '../../models/card';

import { PlayingCard } from '../playing-card/playing-card';

@Component({
  selector: 'app-card-selector',
  imports: [PlayingCard],
  templateUrl: './card-selector.html',
  styleUrl: './card-selector.scss'
})
export class CardSelector {
  selectedCards = input<Card[]>([]);
  disabledCards = input<Card[]>([]);
  maxCards = input(2);
  title = input('Select Cards');

  selectionChange = output<Card[]>();

  readonly deck = createDeck();
  readonly suits = SUITS;

  readonly suitNames: Record<Suit, string> = {
    spades: 'Spades',
    hearts: 'Hearts',
    diamonds: 'Diamonds',
    clubs: 'Clubs'
  };

  getCardsBySuit(suit: Suit): Card[] {
    return this.deck
      .filter(card => card.suit === suit)
      .sort((a, b) => b.value - a.value);
  }

  isSelected(card: Card): boolean {
    return this.selectedCards().some(
      selected => selected.id === card.id
    );
  }

  isDisabled(card: Card): boolean {
    if (this.isSelected(card)) {
      return false;
    }

    return (
      this.disabledCards().some(
        disabled => disabled.id === card.id
      ) ||
      this.selectedCards().length >= this.maxCards()
    );
  }

  toggleCard(card: Card): void {
    const selected = this.selectedCards();

    if (this.isSelected(card)) {
      this.selectionChange.emit(
        selected.filter(item => item.id !== card.id)
      );
      return;
    }

    if (this.isDisabled(card)) {
      return;
    }

    this.selectionChange.emit([...selected, card]);
  }

  clearSelection(): void {
    this.selectionChange.emit([]);
  }

  cardLabel(card: Card): string {
    return getCardLabel(card);
  }
}