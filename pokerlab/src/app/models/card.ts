export type Suit =
  | 'spades'
  | 'hearts'
  | 'diamonds'
  | 'clubs';

export type Rank =
  | '2' | '3' | '4' | '5' | '6'
  | '7' | '8' | '9' | '10'
  | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  id: string;
  rank: Rank;
  suit: Suit;
  value: number;
}

export const SUITS: Suit[] = [
  'spades',
  'hearts',
  'diamonds',
  'clubs'
];

export const RANKS: Rank[] = [
  '2', '3', '4', '5', '6',
  '7', '8', '9', '10',
  'J', 'Q', 'K', 'A'
];

export const SUIT_SYMBOLS: Record<Suit, string> = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣'
};

export const RANK_NAMES: Record<Rank, string> = {
  '2': 'Two',
  '3': 'Three',
  '4': 'Four',
  '5': 'Five',
  '6': 'Six',
  '7': 'Seven',
  '8': 'Eight',
  '9': 'Nine',
  '10': 'Ten',
  J: 'Jack',
  Q: 'Queen',
  K: 'King',
  A: 'Ace'
};

export function createDeck(): Card[] {
  return SUITS.flatMap(suit =>
    RANKS.map((rank, index) => ({
      id: `${rank}-${suit}`,
      rank,
      suit,
      value: index + 2
    }))
  );
}

export function getCardLabel(card: Card): string {
  return `${RANK_NAMES[card.rank]} of ${card.suit}`;
}