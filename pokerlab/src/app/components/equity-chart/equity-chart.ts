import {
  Component,
  ElementRef,
  input,
  viewChild,
  effect,
  OnDestroy
} from '@angular/core';

import Chart from 'chart.js/auto';

import { SimulationResult } from '../../models/analysis';

@Component({
  selector: 'app-equity-chart',
  templateUrl: './equity-chart.html',
  styleUrl: './equity-chart.scss'
})
export class EquityChart implements OnDestroy {

  result = input.required<SimulationResult>();

  canvas = viewChild<ElementRef<HTMLCanvasElement>>(
    'chartCanvas'
  );

  private chart?: Chart<'doughnut'>;

  constructor() {
    effect(() => {
      const canvas = this.canvas();
      const result = this.result();

      if (!canvas) {
        return;
      }

      this.renderChart(
        canvas.nativeElement,
        result
      );
    });
  }

  private renderChart(
    canvas: HTMLCanvasElement,
    result: SimulationResult
  ): void {

    if (this.chart) {
      this.chart.data.datasets[0].data = [
        result.winRate,
        result.tieRate,
        result.lossRate
      ];

      this.chart.update();
      return;
    }

    this.chart = new Chart(canvas, {
      type: 'doughnut',

      data: {
        labels: ['Win', 'Tie', 'Loss'],

        datasets: [{
          data: [
            result.winRate,
            result.tieRate,
            result.lossRate
          ],

          backgroundColor: [
            '#10b981',
            '#f5c451',
            '#ef4444'
          ],

          borderWidth: 0,
          hoverOffset: 6
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '78%',

        animation: {
          duration: 300
        },

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            callbacks: {
              label: context =>
                `${context.label}: ${Number(context.raw).toFixed(2)}%`
            }
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}