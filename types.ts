export interface GroundingSource {
  uri: string;
  title: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface PlayerCondition {
  playerName: string;
  score: number; // 1 to 5
  moodTitle: string;
  kaomoji: string;
  summary: string;
  reasoning: string;
  seasonStats: StatItem[];
  sources: GroundingSource[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}