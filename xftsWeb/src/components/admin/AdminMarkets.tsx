import { useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import StockDetails from "../user/StockDetails";
import type { WatchlistItem } from "@/types/watchlistItem";
import { mockWatchlist } from "@/types/mockData";

const Markets = () => {
  const [watchlist] = useState<WatchlistItem[]>(mockWatchlist);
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
    <div className="mt-8 px-4 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mt-0">Market Data</h2>
          
      <div className="px-3 my-4 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Watchlist
        </span>
  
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
                className={`${item.color} w-10 h-10 rounded-full text-white flex items-center justify-center text-[10px] font-medium`}
              >
                {item.symbol[0]}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">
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
