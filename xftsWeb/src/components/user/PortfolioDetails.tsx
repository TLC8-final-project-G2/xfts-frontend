import React, { useState } from "react";
import { mockAssets } from "@/types/mockData";
import type { AssetHolding } from "@/types/assetHolding";
import { PieChart, Pie, Cell } from "recharts";
import type { Portfolio } from "@/types/portfolio";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bell,
  ArrowUpRight,
  Search,
  Apple,
  Zap,
  Bitcoin,
  Gamepad2,
  TrendingDown,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PortfolioDetailsProps {
  portfolio: Portfolio;
  onBack: () => void;
}

export const PortfolioDetails: React.FC<PortfolioDetailsProps> = ({
  portfolio,
  onBack,
}) => {
  const [isAddingAssets, setIsAddingAssets] = useState(false);
  const [selectedAssets, setSelectedAssets] = useState<AssetHolding[]>([]);
  const [searchAsset, setSearchAsset] = useState("");
  const icons: Record<string, React.ReactNode> = {
    AAPL: <Apple className="h-4 w-4" />,
    TSLA: <Zap className="h-4 w-4" />,
    BTC: <Bitcoin className="h-4 w-4" />,
    NVDA: <Gamepad2 className="h-4 w-4" />,
  };

  const toggleAsset = (asset: AssetHolding) => {
    setSelectedAssets((prev) => {
      const exists = prev.some((a) => a.symbol === asset.symbol);

      if (exists) {
        return prev.filter((a) => a.symbol !== asset.symbol);
      } else {
        return [...prev, asset];
      }
    });
  };

  //filter assets by search
  const filterSearchAsset = mockAssets.filter((asset) => {
    const lowercaseAsset = searchAsset.toLowerCase();
    return (
      asset.name.toLowerCase().includes(lowercaseAsset) ||
      asset.symbol.toLowerCase().includes(lowercaseAsset)
    );
  });

  const handleAddAssets = () => {
    if (selectedAssets) {
      selectedAssets.map((asset) => {
        mockAssets.push(asset);
        console.log("asset pushed: ", asset);
      });
    }
    setSelectedAssets([]);
    setIsAddingAssets(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-gray-50">
      {/* Header */}
      <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            ← Back
          </button>
          <h2 className="text-sm font-medium text-gray-900">
            {portfolio.name}
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="text-gray-400 hover:text-gray-900 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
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

      <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Main Balance Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-end shadow-sm">
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">
                Total Balance
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-2">
                ${portfolio.value.toLocaleString()}
              </h1>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    portfolio.dayChange >= 0
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {portfolio.dayChange >= 0 ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {portfolio.dayChange >= 0 ? "+" : "-"}$
                  {Math.abs(portfolio.dayChange).toLocaleString()} (
                  {portfolio.dayChangePercent}%)
                </span>
                <span className="text-xs text-gray-400">All time</span>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex gap-8">
              <div>
                <p className="text-xs text-gray-500 mb-1">Buying Power</p>
                <p className="text-sm font-semibold text-gray-900">
                  $12,450.00
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Day&apos;s Gain</p>
                <p className="text-sm font-semibold text-emerald-600">
                  +$245.80
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Dividends</p>
                <p className="text-sm font-semibold text-gray-900">$128.40</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Holdings Table */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-gray-900">
                  Your Assets
                </h3>
                <Dialog open={isAddingAssets} onOpenChange={setIsAddingAssets}>
                  <DialogTrigger asChild>
                    <Button variant={"outline"} className="bg-transparent">
                      Add Assets
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Asset</DialogTitle>
                    </DialogHeader>
                    <DialogDescription>
                      Add new assets to {portfolio.name}
                    </DialogDescription>
                    <div className="space-y-4">
                      <div className="flex space-x-2 items-center relative">
                        <Input
                          className=""
                          placeholder="Search assets to add eg. AAPL"
                          onChange={(e) => {
                            setSearchAsset(e.target.value);
                          }}
                        />
                        <Search className="absolute right-3 text-gray-400 -translate-y-1/2op-1/2  w-5 h-5" />
                      </div>
                      <div className="flex flex-col space-y-3">
                        {filterSearchAsset.map((asset, index) => {
                          const uniqueId = `checkbox-${asset.symbol || index}`;

                          return (
                            <div
                              key={uniqueId}
                              className="flex justify-between"
                            >
                              <div className="inline-flex gap-3">
                                <div
                                  className={`${asset.color} w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-semibold`}
                                >
                                  {icons[asset.symbol]
                                    ? icons[asset.symbol]
                                    : asset.symbol[0]}
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">
                                    {asset.name}
                                  </div>
                                  <div className="text-[10px] text-gray-500">
                                    {asset.symbol}
                                  </div>
                                </div>
                              </div>

                              <label
                                className="flex items-center cursor-pointer relative"
                                htmlFor={uniqueId}
                              >
                                <input
                                  type="checkbox"
                                  id={uniqueId}
                                  checked={selectedAssets.some(
                                    (a) => a.symbol === asset.symbol
                                  )}
                                  onChange={() => toggleAsset(asset)}
                                  className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                                />
                                <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                    ></path>
                                  </svg>
                                </span>
                              </label>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => setIsAddingAssets(false)}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                        <Button onClick={handleAddAssets} className="flex-1">
                          Add Assets
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">
                        Asset
                      </th>
                      <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">
                        Price
                      </th>
                      <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">
                        Balance
                      </th>
                      <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">
                        Return
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockAssets.map((asset) => (
                      <tr
                        key={asset.symbol}
                        className="group hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`${asset.color} w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-semibold`}
                            >
                              {asset.symbol[0]}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {asset.symbol}
                              </div>
                              <div className="text-[10px] text-gray-500">
                                {asset.quantity}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="font-medium text-gray-900">
                            ${asset.price.toLocaleString()}
                          </div>
                          <div
                            className={`text-[10px] ${asset.change >= 0 ? "text-emerald-600" : "text-rose-600"}`}
                          >
                            {asset.change >= 0 ? "+" : ""}
                            {asset.change}%
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="font-medium text-gray-900">
                            ${asset.balance.toLocaleString()}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              asset.return >= 0
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {asset.return >= 0 ? "+" : "-"}$
                            {Math.abs(asset.return).toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Allocation */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
              <h3 className="text-sm font-semibold text-gray-900 mb-6">
                Allocation
              </h3>
              <div className="flex-1 flex flex-col items-center justify-center relative">
                <div className="w-48 h-48 relative">
                  <ChartContainer
                    config={{
                      crypto: { label: "Crypto", color: "#f97316" },
                      stocks: { label: "Stocks", color: "#16a34a" },
                      consumer: { label: "Consumer Tech", color: "#111827" },
                      cash: { label: "Cash", color: "#2563eb" },
                    }}
                    className="w-48 h-48 mx-auto"
                  >
                    <div className="relative w-full h-full flex items-center justify-center">
                      <PieChart width={200} height={200}>
                        <Pie
                          data={[
                            { name: "Crypto", value: 25, fill: "#f97316" },
                            { name: "Stocks", value: 17, fill: "#16a34a" },
                            {
                              name: "Consumer Tech",
                              value: 11,
                              fill: "#111827",
                            },
                            { name: "Cash", value: 30, fill: "#2563eb" },
                          ]}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={80}
                          strokeWidth={0}
                        >
                          <Cell fill="#f97316" />
                          <Cell fill="#16a34a" />
                          <Cell fill="#111827" />
                          <Cell fill="#2563eb" />
                        </Pie>

                        <ChartTooltip
                          content={<ChartTooltipContent hideLabel />}
                        />
                      </PieChart>

                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-xs text-gray-400">Cash</span>
                        <span className="text-lg font-bold text-gray-900">
                          30%
                        </span>
                      </div>
                    </div>
                  </ChartContainer>
                </div>
              </div>
              <div className="mt-8 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span className="text-gray-600">Crypto</span>
                  </div>
                  <span className="font-medium">25%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-600"></span>
                    <span className="text-gray-600">Stocks</span>
                  </div>
                  <span className="font-medium">17%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-black"></span>
                    <span className="text-gray-600">Consumer Tech</span>
                  </div>
                  <span className="font-medium">11%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
