import type { WatchlistItem } from "./watchlistItem";
import type { HistoricalTrade } from "./historicalTrade";
import type { Portfolio } from "./portfolio";
import type { AssetHolding } from "./assetHolding";
import type { Exchange } from "./exchange";
import type { Customer } from "./customer";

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

export const mockPortfolios: Portfolio[] = [
  {
    id: "1",
    name: "Growth Portfolio",
    value: 125430,
    dayChange: 2150,
    dayChangePercent: 1.74,
    assets: 12,
    performance: [
      { date: "Mon", value: 120000 },
      { date: "Tue", value: 122000 },
      { date: "Wed", value: 121500 },
      { date: "Thu", value: 124000 },
      { date: "Fri", value: 125430 },
    ],
  },
  {
    id: "2",
    name: "Conservative Portfolio",
    value: 89200,
    dayChange: -340,
    dayChangePercent: -0.38,
    assets: 8,
    performance: [
      { date: "Mon", value: 89500 },
      { date: "Tue", value: 89300 },
      { date: "Wed", value: 89400 },
      { date: "Thu", value: 89100 },
      { date: "Fri", value: 89200 },
    ],
  },
];

export const mockAssets: AssetHolding[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    quantity: "25 Shares",
    price: 182.45,
    balance: 4561.25,
    return: 842.1,
    color: "bg-black",
    change: 1.25,
  },
  {
    symbol: "TSLA",
    name: "Tesla",
    quantity: "10 Shares",
    price: 245.1,
    balance: 2451.0,
    return: -120.4,
    color: "bg-blue-600",
    change: -0.82,
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    quantity: "0.25 Coins",
    price: 42105,
    balance: 10526.25,
    return: 3105.0,
    color: "bg-orange-500",
    change: 2.4,
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    quantity: "15 Shares",
    price: 485.0,
    balance: 7275.0,
    return: 1450.2,
    color: "bg-green-600",
    change: 0.5,
  },
];

export const mockExchanges: Exchange[] = [
        
  { 
    id: 1, 
    name: "Binance",
    time: 12, 
    isActive: true 
  },
  { 
    id: 2, 
    name: "Bitfinex", 
    time: 8,
    isActive: false 
  },
]

export const mockCustomers: Customer[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    isActive: true
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    isActive: false
  },
  {
    id: 3,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    isActive: true
  },
  {
    id: 4,
    name: "Bob Brown",
    email: "bob.brown@example.com",
    isActive: true
  },
  {
    id: 5,
    name: "Charlie Davis",
    email: "charlie.davis@example.com",
    isActive: false
  }
];