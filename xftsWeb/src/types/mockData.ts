import type { WatchlistItem } from "./watchlistItem";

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
