
import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { HandExplorer } from '../../services/hand-explorer';

import {
  StartingHand,
  StartingHandType,
  HandRankingReference
} from '../../models/starting-hand';

import {
  PlayingCard
} from '../../components/playing-card/playing-card';

type HandFilter = 'all' | StartingHandType;

@Component({
  selector: 'app-explorer',
  imports: [PlayingCard],
  templateUrl: './explorer.html',
  styleUrl: './explorer.scss'
})
export class Explorer {

  private readonly handExplorer = inject(HandExplorer);

  readonly ranks = this.handExplorer.ranks.map(
    rank => rank === '10' ? 'T' : rank
  );

  readonly matrix =
    this.handExplorer.getStartingHandMatrix();

  readonly startingHands = this.matrix.flat();

  readonly rankings =
    this.handExplorer.getHandRankings();

  readonly filters: {
    label: string;
    value: HandFilter;
  }[] = [
    { label: 'All Hands', value: 'all' },
    { label: 'Pocket Pairs', value: 'pair' },
    { label: 'Suited', value: 'suited' },
    { label: 'Offsuit', value: 'offsuit' }
  ];

  activeFilter = signal<HandFilter>('all');

  selectedHand = signal<StartingHand>(
    this.matrix[0][0]
  );

  selectedRanking = signal<HandRankingReference>(
    this.rankings[0]
  );

  filteredHands = computed(() => {

    const filter = this.activeFilter();

    if (filter === 'all') {
      return this.startingHands;
    }

    return this.startingHands.filter(
      hand => hand.type === filter
    );
  });

  filteredCombinations = computed(() =>
    this.filteredHands().reduce(
      (total, hand) => total + hand.combinations,
      0
    )
  );

  filteredProbability = computed(() =>
    this.filteredCombinations() / 1326 * 100
  );

  selectedHandDescription = computed(() => {

    switch (this.selectedHand().type) {

      case 'pair':
        return 'Two cards of the same rank.';

      case 'suited':
        return 'Two different ranks with the same suit.';

      case 'offsuit':
        return 'Two different ranks with different suits.';
    }
  });

  selectedHandType = computed(() => {

    switch (this.selectedHand().type) {

      case 'pair':
        return 'Pocket Pair';

      case 'suited':
        return 'Suited Hand';

      case 'offsuit':
        return 'Offsuit Hand';
    }
  });

  matchesFilter(hand: StartingHand): boolean {

    return this.activeFilter() === 'all' ||
      hand.type === this.activeFilter();
  }

  selectFilter(filter: HandFilter): void {

    this.activeFilter.set(filter);

    if (!this.matchesFilter(this.selectedHand())) {

      const firstHand = this.filteredHands()[0];

      if (firstHand) {
        this.selectedHand.set(firstHand);
      }
    }
  }

  selectHand(hand: StartingHand): void {

    if (!this.matchesFilter(hand)) {
      return;
    }

    this.selectedHand.set(hand);
  }

  selectRanking(ranking: HandRankingReference): void {
    this.selectedRanking.set(ranking);
  }

  resetExplorer(): void {

    this.activeFilter.set('all');

    this.selectedHand.set(this.matrix[0][0]);

    this.selectedRanking.set(this.rankings[0]);
  }
}
