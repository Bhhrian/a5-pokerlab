import { Card } from './card';

export interface SimulationConfig {
  heroCards: Card[];
  boardCards: Card[];
  opponents: number;
  iterations: number;
}

export interface SimulationResult {
  iterations: number;

  wins: number;
  ties: number;
  losses: number;

  winRate: number;
  tieRate: number;
  lossRate: number;
  equity: number;

  executionTime: number;

  handDistribution: Record<string, number>;
}

export interface AnalysisRecord {
  id: string;
  createdAt: string;
  config: SimulationConfig;
  result: SimulationResult;
}