import type { WatchlistItem } from "./watchlistItem";
import type { HistoricalTrade } from "./historicalTrade";

export const mockWatchlist: WatchlistItem[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 182.45,
    change: 1.2,
    color: "bg-black",
  },
  {
    symbol: "TSLA",
    name: "Tesla",
    price: 245.1,
    change: -0.8,
    color: "bg-blue-600",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 42105,
    change: 2.4,
    color: "bg-orange-500",
  },
];

export const mockHistory: HistoricalTrade[] = [
  {
    id: "1",
    symbol: "TSLA",
    side: "BUY",
    quantity: 50,
    executedPrice: 242.3,
    totalValue: 12115,
    pnl: 340,
    status: "OPEN",
    executedAt: "2024-11-30 14:22",
  },
  {
    id: "2",
    symbol: "GOOGL",
    side: "SELL",
    quantity: 30,
    executedPrice: 139.5,
    totalValue: 4185,
    pnl: -125,
    status: "SUCCESSFUL",
    executedAt: "2024-11-30 11:45",
  },
  {
    id: "3",
    symbol: "META",
    side: "BUY",
    quantity: 100,
    executedPrice: 418.75,
    totalValue: 41875,
    pnl: 0,
    status: "CANCELLED",
    executedAt: "2024-11-29 09:30",
  },
  {
    id: "4",
    symbol: "NFLX",
    side: "SELL",
    quantity: 25,
    executedPrice: 280.6,
    totalValue: 7015,
    pnl: 215,
    status: "SUCCESSFUL",
    executedAt: "2024-11-29 16:00",
  },
  {
    id: "5",
    symbol: "AMZN",
    side: "BUY",
    quantity: 75,
    executedPrice: 195.2,
    totalValue: 14640,
    pnl: 0,
    status: "FAILED",
    executedAt: "2024-11-28 10:15",
  },
];