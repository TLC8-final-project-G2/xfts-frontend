import React, { useState } from "react";
import { Search, Bell, ArrowUpRight, ArrowDownRight, ChevronDown } from "lucide-react";
import type { StockDetailsProps } from "@/types/stockDetailsProps";

const StockDetails: React.FC<StockDetailsProps> = ({ stock, onBack }) => {
  const [timeframe, setTimeframe] = useState("1W");
  const [orderType, setOrderType] = useState<string>("buy");
  const [orderMethod, setOrderMethod] = useState<"limit" | "market">("limit");
  const [limitPrice, setLimitPrice] = useState(stock.price.toString());
  const [quantity, setQuantity] = useState("1");

  const priceForCalculation =
    orderMethod === "market" ? stock.price : parseFloat(limitPrice);
  const estimatedCost = 0 || (priceForCalculation * parseInt(quantity)).toFixed(2);
  const buyingPower = "12,450.00";

  const mockStats = {
    marketCap: "2.85T",
    volume24h: "45.2M",
    openPrice: "180.12",
    peRatio: "29.4",
    high52w: "198.23",
    low52w: "124.17",
    divYield: "0.52%",
    avgVol: "52.1M",
  };

  const handleOrder = (orderType: string) => {
    if (orderType === "buy"){
      handleBuy();
    } else {
      handleSell();
    }

  };

  const handleSell = () =>{
    console.log("order sold: ", orderMethod)

  };

  const handleBuy = () => {
    console.log("order bought: ", orderMethod)

  };

  const isFormValid = quantity.trim() &&  (orderMethod === 'market' || (orderMethod === 'limit' && limitPrice.trim()));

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
              Stocks
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">{stock.symbol}</span>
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
            {/* Stock Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="flex gap-3 mb-1 items-center">
                  <div
                    className={`${stock.color} w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg text-white`}
                  >
                    {stock.symbol[0]}
                  </div>
                  <div>
                    <h1 className="text-base font-semibold text-gray-900">
                      {stock.name}
                    </h1>
                    <p className="text-xs text-gray-500">
                      NASDAQ: {stock.symbol}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-medium tracking-tight text-gray-900">
                    ${stock.price.toFixed(2)}
                  </span>
                  <span
                    className={`text-sm font-medium flex items-center gap-0.5 ${
                      stock.change >= 0 ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {stock.change >= 0 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(stock.change)}%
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
            <div className="w-full h-80 bg-white rounded-xl border border-gray-200 p-4 mb-8 relative overflow-hidden shadow-sm">
              <svg
                className="w-full h-full"
                preserveAspectRatio="none"
                viewBox="0 0 1000 300"
              >
                <defs>
                  <linearGradient
                    id="chartGradient"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#10b981"
                      stopOpacity="0.1"
                    ></stop>
                    <stop
                      offset="100%"
                      stopColor="#10b981"
                      stopOpacity="0"
                    ></stop>
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="75"
                  x2="1000"
                  y2="75"
                  stroke="#f3f4f6"
                  strokeWidth="1"
                ></line>
                <line
                  x1="0"
                  y1="150"
                  x2="1000"
                  y2="150"
                  stroke="#f3f4f6"
                  strokeWidth="1"
                ></line>
                <line
                  x1="0"
                  y1="225"
                  x2="1000"
                  y2="225"
                  stroke="#f3f4f6"
                  strokeWidth="1"
                ></line>
                <path
                  d="M0,250 C100,240 150,260 250,200 C350,140 400,180 500,150 C600,120 700,160 800,100 C850,70 950,90 1000,50 V300 H0 Z"
                  fill="url(#chartGradient)"
                ></path>
                <path
                  d="M0,250 C100,240 150,260 250,200 C350,140 400,180 500,150 C600,120 700,160 800,100 C850,70 950,90 1000,50"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                ></path>
              </svg>
              <div className="absolute top-[50px] right-[20%] flex flex-col items-center pointer-events-none">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white shadow-sm mb-1"></div>
                <div className="bg-gray-900 text-white text-[10px] px-2 py-1 rounded shadow-lg font-medium">
                  ${stock.price.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Market Cap</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.marketCap}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Vol (24h)</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.volume24h}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Open Price</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.openPrice}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">P/E Ratio</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.peRatio}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">52 Wk High</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.high52w}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">52 Wk Low</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.low52w}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Div Yield</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.divYield}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-medium">Avg Vol</p>
                <p className="text-sm font-medium text-gray-900">
                  {mockStats.avgVol}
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
              onClick={() => setOrderType("buy")}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all text-center ${
                orderType === "buy"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setOrderType("sell")}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all text-center ${
                orderType === "sell"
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
                value={orderMethod}
                onChange={(e) =>
                  setOrderMethod(e.target.value as "limit" | "market")
                }
                className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all font-medium cursor-pointer"
              >
                <option value="limit">Limit Order</option>
                <option value="market">Market Order</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-4 mb-6">
            {orderMethod === "limit" && (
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
            {orderMethod === "market" && (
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
                    value={stock.price.toFixed(2)}
                    disabled
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg pl-6 pr-3 py-2 focus:outline-none cursor-not-allowed font-medium"
                  />
                </div>
              </div>
            )}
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
                  onChange={(e) => setQuantity(e.target.value)}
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
              orderType === "buy" &&
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Buying Power</span>
                <span className={`font-medium ${ Number(buyingPower.replace(/,/g, "")) >= Number(estimatedCost.replace(/,/g, "")) ? "text-gray-900" : "text-red-400"} `}>${buyingPower}</span>
              </div>
            }
          </div>

          {/* Action Button */}
          <button className={`w-full ${isFormValid ? "bg-gray-900 hover:bg-black" : "bg-gray-300 cursor-not-allowed text-gray-500"} text-white text-sm font-medium py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2`} disabled = {!isFormValid} onClick={() => handleOrder(orderType)}>
            <span>
              {orderType === "buy" ? "Buy" : "Sell"} {stock.symbol}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
};

export default StockDetails;
