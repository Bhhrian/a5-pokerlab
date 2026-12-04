import { Routes } from '@angular/router';
import { Calculator } from './pages/calculator/calculator';
import { Analyzer } from './pages/analyzer/analyzer';
import { Explorer } from './pages/explorer/explorer';
import { History } from './pages/history/history';

export const routes: Routes = [
  { path: '', redirectTo: 'calculator', pathMatch: 'full' },
  {
    path: 'calculator',
    component: Calculator,
    title: 'Equity Calculator | PokerLab'
  },
  {
    path: 'analyzer',
    component: Analyzer,
    title: 'Probability Analyzer | PokerLab'
  },
  {
    path: 'explorer',
    component: Explorer,
    title: 'Hand Explorer | PokerLab'
  },
  {
    path: 'history',
    component: History,
    title: 'Analysis History | PokerLab'
  },
  { path: '**', redirectTo: 'calculator' }
];