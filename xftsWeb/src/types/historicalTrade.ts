export interface HistoricalTrade {
  id: string;
  symbol: string;
  side: "BUY" | "SELL";
  quantity: number;
  executedPrice: number;
  totalValue: number;
  pnl: number;
  status: "SUCCESSFUL" | "CANCELLED" | "FAILED" | "OPEN" | "FILLED";
  executedAt: string;
}
