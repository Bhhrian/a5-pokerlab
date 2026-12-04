import { Component, input, computed } from '@angular/core';

import {
  Card,
  SUIT_SYMBOLS,
  getCardLabel
} from '../../models/card';

@Component({
  selector: 'app-playing-card',
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.scss'
})
export class PlayingCard {
  card = input<Card | null>(null);
  compact = input(false);

  symbol = computed(() => {
    const card = this.card();
    return card ? SUIT_SYMBOLS[card.suit] : '';
  });

  isRed = computed(() => {
    const suit = this.card()?.suit;
    return suit === 'hearts' || suit === 'diamonds';
  });

  label = computed(() => {
    const card = this.card();
    return card ? getCardLabel(card) : 'Empty card slot';
  });
}