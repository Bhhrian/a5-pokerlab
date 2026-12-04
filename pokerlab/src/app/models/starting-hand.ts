
import { Card } from './card';

export type StartingHandType =
  | 'pair'
  | 'suited'
  | 'offsuit';

export interface StartingHand {
  label: string;
  type: StartingHandType;
  combinations: number;
  probability: number;
  cards: Card[];
}

export interface HandRankingReference {
  rank: number;
  name: string;
  description: string;
  combinations: number;
  probability: number;
  cards: Card[];
}

export const TOTAL_STARTING_COMBINATIONS = 1326;

export const TOTAL_FIVE_CARD_COMBINATIONS = 2598960;
