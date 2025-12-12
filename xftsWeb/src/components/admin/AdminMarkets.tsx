import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import StockDetails from "../user/StockDetails";
import { logos, product_names } from "@/types/stockDetails";
import { Loader2 } from "lucide-react";

export interface productDTO {
  ask_price: number;
  buy_limit: number;
  ticker: string;
  bid_price: number;
  max_price_shift: number;
  sell_limit: number;
  last_traded_price: number;
}

const Markets = () => {
  const [product, setProduct] = useState<productDTO[]>([]);
  const [selectedStock, setSelectedStock] = useState<productDTO | null>(null);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/market/product/all");
        const json = await res.json();

        setProduct(json);
        console.log(product);
      } catch (error) {
        console.error("Error fetching chart:", error);
      }
      finally{
        setLoading(false);
      }
    };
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
        <h2 className="text-2xl font-bold text-foreground mt-0">Market Data</h2>
          
      <div className="px-3 my-4 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Watchlist
        </span>
  
      </div>
      <div className="space-y-1">
         {

      loading ? (<Loader2 className="size-10 animate-spin text-gray-500" />): (
      <div className="space-y-1">
        
        { product.map((item) => (
          <button
            type="button"
            key={item.ticker}
            onClick={() => setSelectedStock(item)}
            className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-md group transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <img
                src={logos[item.ticker]}
                alt="Company logos"
                className=" object-contain size-8 rounded-xs"
              />

              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">
                  {item.ticker}
                </div>
                <div className="text-[10px] text-gray-500">{product_names[item.ticker]}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-md font-medium text-gray-900">
                ${item.ask_price.toFixed(2)}
              </div>
              <div
                className={`text-[12px] font-medium flex items-center justify-end gap-1 ${item.max_price_shift >= 0 ? "text-emerald-600" : "text-rose-600"}`}
              >
                {item.max_price_shift >= 0 ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                {Math.abs(item.max_price_shift)}%
                
              </div>
            </div>
          </button>
        ))}
          
      </div>)
}
      </div>
    </div>
  );
};

export default Markets;
