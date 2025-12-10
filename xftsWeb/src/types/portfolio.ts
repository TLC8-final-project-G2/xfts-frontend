export interface Portfolio {
  id: string;
  name: string;
  value: number;
  dayChange: number;
  dayChangePercent: number;
  assets: number;
  performance: Array<{ date: string; value: number }>;
}