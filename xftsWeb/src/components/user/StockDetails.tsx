import React, { useState } from "react";
import {
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
} from "lucide-react";
import MarketHistory from "../MarketHistory";

// import { mockHistory } from "@/types/mockData";
// import type { HistoricalTrade } from "@/types/historicalTrade";
import { useNavigate } from "react-router-dom";
import type { ProductProps } from "@/types/productProps";
;
import { logos} from "@/types/stockDetails";
import type { BuyStockProps } from "@/types/buyStockProps";
import type { SellStockProps } from "@/types/sellStockProps";
import { useBuyStock } from "@/api/orders/buyStock";
import { useSellStock } from "@/api/orders/sellStock";

const StockDetails: React.FC<ProductProps> = ({ product, onBack }) => {
  const sessionUserId = sessionStorage.getItem('userId');
  const [timeframe, setTimeframe] = useState("1W");
  const [orderSide, setOrderSide] = useState<"BUY" | "SELL">("BUY");
  const [orderType, setOrderType] = useState<"LIMIT" | "MARKET">("LIMIT");
  const [limitPrice, setLimitPrice] = useState(product.ask_price.toString());
  const [quantity, setQuantity] = useState(1) ;
  const navigate = useNavigate();

  const priceForCalculation = orderType === "MARKET" ? product.ask_price : parseFloat(limitPrice);
  const estimatedCost = (priceForCalculation * quantity || 0).toFixed(2);
  const buyingPower = "12,450.00";

  const handleOrder = (orderSide: string) => {
    const baseOrder = {
      type: orderType,
      side: orderSide,
      quantity,
      product: product.ticker,
      clientId:sessionUserId!,
    }

    const orderDetails = orderType === "LIMIT" ? {...baseOrder, price: parseFloat(limitPrice),} :baseOrder;

    if (orderSide === "BUY"){
      handleBuy(orderDetails as BuyStockProps)
    } else if (orderSide === "SELL"){
      handleSell(orderDetails as SellStockProps)
    } else{
      return;
    }

  };


  const handleBuy = async (order: BuyStockProps) => {
    if (!sessionUserId){
      return
    }

    try {
      console.log("Buy order is: ", order)
        const response = await useBuyStock(order);
        console.log(response.data);

    } catch (err){

    }

  };

  const handleSell = async (order: SellStockProps) => {
    if (!sessionUserId){
      return
    }

    try {
      console.log("Sell order is: ", order)
        const response = await useSellStock(order);
        console.log(response.data);

    } catch (err){

    }

  }

  const hasValidQuantity = Number.isInteger(quantity) && quantity > 0;
  const hasValidLimitPrice = orderType === "MARKET" || ((orderType === "LIMIT") && limitPrice.trim() && (Number(limitPrice) > 0));
  const hasEnoughBuyingPower = orderSide === "SELL" || (Number(buyingPower.replace(/,/g, "")) >= Number(estimatedCost.replace(/,/g, "")));

 const isFormValid = hasValidQuantity && hasValidLimitPrice && hasEnoughBuyingPower;
  return (
    <div className="flex-1 flex w-full h-full">
      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-14 border-b border-gray-200 bg-white/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-gray-900 cursor-pointer transition-colors"
            >
              products
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">{product.ticker}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search assets..."
                className="pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 focus:bg-white transition-all w-64"
              />
            </div>
            <button className="text-gray-400 hover:text-gray-900 transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
              <svg
                className="w-full h-full text-gray-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
          </div>
        </header>

        {/* Chart & Data Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 scroll-smooth">
          <div className="max-w-5xl mx-auto w-full">
            {/* product Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="flex gap-3 mb-1 items-center">
                  <div
                    className={` w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg text-white`}
                  >
                    <img src={logos[product.ticker]}  alt="Company Logos" />
                    
                  </div>
                  <div>
                    <h1 className="text-base font-semibold text-gray-900">
                      {product.ticker}
                    </h1>
                    <p className="text-xs text-gray-500">
                      NASDAQ: {product.ticker}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-medium tracking-tight text-gray-900">
                    ${product.ask_price.toFixed(2)}
                  </span>
                  <span
                    className={`text-sm font-medium flex items-center gap-0.5 ${
                      product.max_price_shift >= 0 ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {product.max_price_shift >= 0 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(product.max_price_shift)}%
                  </span>
                  <span className="text-xs text-gray-400">Today</span>
                </div>
              </div>

              {/* Timeframe Toggle */}
              <div className="bg-gray-100 p-1 rounded-lg inline-flex items-center">
                {["1D", "1W", "1M", "YTD", "1Y"].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                      timeframe === tf
                        ? "text-gray-900 bg-white shadow-sm"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Chart Visual */}
            <MarketHistory product = {product.ticker} />
      

            {/* Stats Grid */}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 my-8">
              <div className="space-y-1 ">
                <p className="text-xs text-gray-500 font-medium">Bid Price</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.bid_price}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Sell Limit</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.sell_limit}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Max Price Shift</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.max_price_shift}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Last Traded Price</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.last_traded_price}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Buy Limit</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.buy_limit}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Ask Price</p>
                <p className="text-sm font-medium text-gray-900">
                  {product.ask_price}
                </p>
              </div>
         
          
            </div>

            <div className="h-10"></div>
          </div>
        </div>
      </main>

      {/* Right Panel: Order Entry */}
      <aside className="w-80 border-l border-gray-200 bg-white hidden md:flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-sm font-medium text-gray-900 mb-4">
            Place Order
          </h2>

          {/* Buy/Sell Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
            <button
              onClick={() => setOrderSide("BUY")}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all text-center ${
                orderSide === "BUY"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setOrderSide("SELL")}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all text-center ${
                orderSide === "SELL"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Sell
            </button>
          </div>

          {/* Order Type */}
          <div className="mb-4">
            <label className="block text-xs text-gray-500 font-medium mb-2">
              Order Type
            </label>
            <div className="relative">
              <select
                value={orderType}
                onChange={(e) =>
                  setOrderType(e.target.value as "LIMIT" | "MARKET")
                }
                className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all font-medium cursor-pointer"
              >
                <option value="LIMIT">Limit Order</option>
                <option value="MARKET">Market Order</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-4 mb-6">
            {orderType === "LIMIT" && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Limit Price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    $
                  </span>
                  <input
                    type="number"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-lg pl-6 pr-3 py-2 focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all font-medium"
                  />
                </div>
              </div>
            )}
            {/* {orderType === "MARKET" && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Market Price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    $
                  </span>
                  <input
                    type="number"
                    value={product.ask_price.toFixed(2)}
                    disabled
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg pl-6 pr-3 py-2 focus:outline-none cursor-not-allowed font-medium"
                  />
                </div>
              </div>
            )} */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Quantity
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="1"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-lg pl-3 pr-12 py-2 focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all font-medium"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-medium">
                  Shares
                </span>
              </div>
            </div>
          </div>
          
          {/* Calculations */}
          <div className="space-y-2 mb-6">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Estimated Cost</span>
              <span className="font-medium text-gray-900">
                ${estimatedCost}
              </span>
            </div>
            {
              orderSide === "BUY" &&
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Buying Power</span>
                <span className={`font-medium ${ Number(buyingPower.replace(/,/g, "")) >= Number(estimatedCost.replace(/,/g, "")) ? "text-gray-900" : "text-red-400"} `}>${buyingPower}</span>
              </div>
            }
          </div>

          {/* Action Button */}
          <button className={`w-full ${isFormValid ? "bg-gray-900 hover:bg-black" : "bg-gray-300 cursor-not-allowed text-gray-500"} text-white text-sm font-medium py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2`} disabled = {!isFormValid} onClick={() => handleOrder(orderSide)}>
            <span>
              {orderSide === "BUY" ? "BUY" : "SELL"} {product.ticker}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
};

export default StockDetails;
