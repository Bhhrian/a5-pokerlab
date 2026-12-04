import {
  Component,
  signal,
  computed,
  inject
} from '@angular/core';

import {
  Probability,
  DrawingStage
} from '../../services/probability';

@Component({
  selector: 'app-analyzer',
  templateUrl: './analyzer.html',
  styleUrl: './analyzer.scss'
})
export class Analyzer {

  private readonly probability = inject(Probability);

  stage = signal<DrawingStage>('flop');

  outs = signal(9);

  potSize = signal(100);

  callAmount = signal(25);

  activePreset = signal<string | null>('flush');

  readonly presets = [
    {
      id: 'flush',
      name: 'Flush Draw',
      outs: 9,
      description:
        'Four cards of the same suit.'
    },
    {
      id: 'open-ended',
      name: 'Open-ended Straight Draw',
      outs: 8,
      description:
        'Four consecutive ranks with two possible ends.'
    },
    {
      id: 'gutshot',
      name: 'Gutshot Straight Draw',
      outs: 4,
      description:
        'One missing rank inside a straight.'
    },
    {
      id: 'overcards',
      name: 'Two Overcards',
      outs: 6,
      description:
        'Six possible cards that pair either overcard.'
    },
    {
      id: 'set',
      name: 'Pocket Pair to Set',
      outs: 2,
      description:
        'Two remaining cards of your paired rank.'
    },
    {
      id: 'combo',
      name: 'Flush + Open-ended Draw',
      outs: 15,
      description:
        'Combined draw with two overlapping outs.'
    }
  ];

  drawingResult = computed(() =>
    this.probability.calculateDrawingProbability(
      this.outs(),
      this.stage()
    )
  );

  potOddsResult = computed(() => {

    const pot = this.potSize();
    const call = this.callAmount();

    if (
      !Number.isFinite(pot) ||
      !Number.isFinite(call) ||
      pot < 0 ||
      call <= 0
    ) {
      return null;
    }

    return this.probability.calculatePotOdds(
      pot,
      call
    );
  });

  comparisonRows = computed(() => {

    return this.presets.map(preset => {

      const result =
        this.probability.calculateDrawingProbability(
          preset.outs,
          this.stage()
        );

      return {
        ...preset,
        nextCard: result.nextCard,
        byRiver: result.byRiver
      };
    });
  });

  updateStage(stage: DrawingStage): void {
    this.stage.set(stage);
  }

  updateOuts(value: string): void {

    const count = Number(value);

    if (!Number.isFinite(count)) {
      return;
    }

    this.outs.set(
      Math.min(20, Math.max(0, Math.round(count)))
    );

    this.activePreset.set(null);
  }

  selectPreset(id: string): void {

    const preset = this.presets.find(
      item => item.id === id
    );

    if (!preset) {
      return;
    }

    this.outs.set(preset.outs);
    this.activePreset.set(id);
  }

  updatePotSize(value: string): void {
    this.potSize.set(
      value.trim() === '' ? NaN : Number(value)
    );
  }

  updateCallAmount(value: string): void {
    this.callAmount.set(
      value.trim() === '' ? NaN : Number(value)
    );
  }

  resetAnalyzer(): void {
    this.stage.set('flop');
    this.outs.set(9);
    this.potSize.set(100);
    this.callAmount.set(25);
    this.activePreset.set('flush');
  }
}