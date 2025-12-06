import React, { useState } from "react";
import { Plus, TrendingUp, TrendingDown } from "lucide-react";
import StockDetails from "./StockDetails";

interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  color: string;
}

const mockWatchlist: WatchlistItem[] = [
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

const Markets = () => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(mockWatchlist);
  const [selectedStock, setSelectedStock] = useState<WatchlistItem | null>(
    null
  );

  if (selectedStock) {
    return (
      <StockDetails
        stock={selectedStock}
        onBack={() => setSelectedStock(null)}
      />
    );
  }

  return (
    <div className="mt-8 px-4 lg:px-6">
      <div className="px-3 mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Watchlist
        </span>
        <button
          type="button"
          className="text-gray-400 hover:text-gray-900 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-1">
        {watchlist.map((item) => (
          <button
            type="button"
            key={item.symbol}
            onClick={() => setSelectedStock(item)}
            className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-md group transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className={`${item.color} w-6 h-6 rounded-full text-white flex items-center justify-center text-[10px] font-medium`}
              >
                {item.symbol[0]}
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-gray-900">
                  {item.symbol}
                </div>
                <div className="text-[10px] text-gray-500">{item.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-gray-900">
                {typeof item.price === "number" && item.price > 1000
                  ? item.price.toLocaleString()
                  : item.price}
              </div>
              <div
                className={`text-[10px] font-medium flex items-center justify-end gap-1 ${item.change >= 0 ? "text-emerald-600" : "text-rose-600"}`}
              >
                {item.change >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(item.change)}%
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Markets;
