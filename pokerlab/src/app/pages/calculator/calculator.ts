import {
  Component,
  signal,
  computed,
  inject
} from '@angular/core';

import { Card } from '../../models/card';

import {
  SimulationConfig,
  SimulationResult
} from '../../models/analysis';

import { HandCategory, HAND_NAMES } from '../../models/hand';

import { PlayingCard } from '../../components/playing-card/playing-card';
import { CardSelector } from '../../components/card-selector/card-selector';
import { EquityChart } from '../../components/equity-chart/equity-chart';

import { PokerEngine } from '../../services/poker-engine';
import { Simulation } from '../../services/simulation';

@Component({
  selector: 'app-calculator',
  imports: [
    PlayingCard,
    CardSelector,
    EquityChart
  ],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss'
})
export class Calculator {

  private readonly pokerEngine = inject(PokerEngine);
  private readonly simulation = inject(Simulation);

  heroCards = signal<Card[]>([]);
  boardCards = signal<Card[]>([]);

  opponents = signal(1);
  iterations = signal(5000);

  isRunning = signal(false);
  progress = signal(0);

  result = signal<SimulationResult | null>(null);
  errorMessage = signal('');

  lastConfig = signal<SimulationConfig | null>(null);

  readonly opponentOptions = [
    1, 2, 3, 4, 5, 6, 7, 8
  ];

  readonly iterationOptions = [
    1000,
    5000,
    10000,
    25000,
    50000
  ];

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

  currentStage = computed(() => {
    switch (this.boardCards().length) {
      case 0:
        return 'Preflop';

      case 3:
        return 'Flop';

      case 4:
        return 'Turn';

      case 5:
        return 'River';

      default:
        return 'Incomplete Board';
    }
  });

  canCalculate = computed(() => {
    return (
      this.heroCards().length === 2 &&
      [0, 3, 4, 5].includes(this.boardCards().length) &&
      !this.isRunning()
    );
  });

  validationMessage = computed(() => {

    if (this.heroCards().length !== 2) {
      return 'Select exactly two hole cards.';
    }

    if (![0, 3, 4, 5].includes(this.boardCards().length)) {
      return 'Select 0, 3, 4, or 5 community cards.';
    }

    return '';
  });

  distribution = computed(() => {

    const result = this.result();

    if (!result) {
      return [];
    }

    return Array.from({ length: 10 }, (_, index) => {

      const category = (9 - index) as HandCategory;

      const name = HAND_NAMES[category];

      const count =
        result.handDistribution[name] ?? 0;

      return {
        name,
        count,
        percentage:
          (count / result.iterations) * 100
      };
    });
  });

  updateHeroCards(cards: Card[]): void {
    if (this.isRunning()) return;

    this.heroCards.set(cards);
    this.clearResult();
  }

  updateBoardCards(cards: Card[]): void {
    if (this.isRunning()) return;

    this.boardCards.set(cards);
    this.clearResult();
  }

  updateOpponents(value: string): void {
    if (this.isRunning()) return;

    this.opponents.set(Number(value));
    this.clearResult();
  }

  updateIterations(value: string): void {
    if (this.isRunning()) return;

    this.iterations.set(Number(value));
    this.clearResult();
  }

  private clearResult(): void {
    this.result.set(null);
    this.lastConfig.set(null);
    this.errorMessage.set('');
    this.progress.set(0);
  }

  resetAll(): void {
    if (this.isRunning()) return;

    this.heroCards.set([]);
    this.boardCards.set([]);

    this.clearResult();
  }

  async calculateEquity(): Promise<void> {

    if (!this.canCalculate()) {
      return;
    }

    this.clearResult();

    this.isRunning.set(true);

    const config: SimulationConfig = {
      heroCards: [...this.heroCards()],
      boardCards: [...this.boardCards()],
      opponents: this.opponents(),
      iterations: this.iterations()
    };

    try {

      const result = await this.simulation.simulate(
        config,
        progress => {
          this.progress.set(progress);
        }
      );

      this.result.set(result);
      this.lastConfig.set(config);

    } catch (error) {

      this.errorMessage.set(
        error instanceof Error
          ? error.message
          : 'Simulation failed. Please try again.'
      );

    } finally {

      this.isRunning.set(false);

    }
  }
}