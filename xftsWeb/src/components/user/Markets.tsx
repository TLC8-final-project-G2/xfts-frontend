import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import StockDetails from "./StockDetails";



export interface productDTO{
        ask_price: number;
        buy_limit: number;
        ticker: string;
        bid_price: number;
        max_price_shift: number;
        sell_limit: number;
        last_traded_price: number;
    };

const Markets = () => {
  const [product, setProduct] = useState<productDTO[]>([]);
  const [selectedStock, setSelectedStock] = useState<productDTO | null>(
    null
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/market/product/all");
        const json = await res.json();

        setProduct(json);
        console.log(product)
      } catch (error) {
        console.error("Error fetching chart:", error);
      }
    }
    fetchData();
  }, []);

  if (selectedStock) {
    return (
      <StockDetails
        product={selectedStock}
        onBack={() => setSelectedStock(null)}
      />
    );
  }

  return (
    <div className="mt-8 px-4 lg:px-8">
      <div className="px-3 mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Watchlist
        </span>
  
      </div>
      <div className="space-y-1">
        {product.map((item) => (
          <button
            type="button"
            key={item.ticker}
            onClick={() => setSelectedStock(item)}
            className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-md group transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className={` w-10 h-10 rounded-full text-white flex items-center justify-center text-[10px] font-medium`}
              >
                {item.ticker[0]}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">
                  {item.ticker}
                </div>
                <div className="text-[10px] text-gray-500">{item.ticker}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-gray-900">
                {typeof item.bid_price === "number" && item.bid_price > 1000
                  ? item.bid_price.toLocaleString()
                  : item.bid_price}
              </div>
              <div
                className={`text-[10px] font-medium flex items-center justify-end gap-1 ${item.max_price_shift >= 0 ? "text-emerald-600" : "text-rose-600"}`}
              >
                {item.max_price_shift >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(item.max_price_shift)}%
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Markets;
