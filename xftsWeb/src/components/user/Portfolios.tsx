"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Plus,TrendingUp,TrendingDown,BarChart3, Trash2,Bell,ArrowUpRight,Search,Apple, Zap, Bitcoin, Gamepad2} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { PieChart, Pie, Cell } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface Portfolio {
  id: string;
  name: string;
  value: number;
  dayChange: number;
  dayChangePercent: number;
  assets: number;
  performance: Array<{ date: string; value: number }>;
}

interface AssetHolding {
  symbol: string;
  name: string;
  quantity: string;
  price: number;
  balance: number;
  return: number;
  color: string;
  change: number;
}

const mockPortfolios: Portfolio[] = [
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

const mockAssets: AssetHolding[] = [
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

interface PortfolioDetailsProps {
  portfolio: Portfolio;
  onBack: () => void;
}

const PortfolioDetails: React.FC<PortfolioDetailsProps> = ({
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
  const filterSearchAsset = mockAssets.filter(asset => {
    const lowercaseAsset = searchAsset.toLowerCase();
    return (
      asset.name.toLowerCase().includes(lowercaseAsset) || asset.symbol.toLowerCase().includes(lowercaseAsset)
    );
  });
  

  const handleAddAssets = () => {
    if (selectedAssets){
      selectedAssets.map(asset => {
        mockAssets.push(asset);
        console.log("asset pushed: ",asset)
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
                        <Input className="" placeholder="Search assets to add eg. AAPL" onChange={(e) => {setSearchAsset(e.target.value);}}/>
                        <Search className="absolute right-3 text-gray-400 -translate-y-1/2op-1/2  w-5 h-5"/>
                      </div>
                      <div className="flex flex-col space-y-3">
                        {filterSearchAsset.map((asset, index) => {
                          
                          const uniqueId = `checkbox-${asset.symbol || index}`;

                          return (
                            <div key={uniqueId} className="flex justify-between">
                              <div className="inline-flex gap-3">
                                <div
                                  className={`${asset.color} w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-semibold`}
                                >
                                  {icons[asset.symbol] ? icons[asset.symbol] : (asset.symbol[0])}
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
                              
                              <label className="flex items-center cursor-pointer relative" htmlFor={uniqueId}>
                                <input 
                                  type="checkbox"
                                  
                                  id={uniqueId}
                                  checked = {selectedAssets.some((a) => a.symbol === asset.symbol)}
                                  onChange={() => toggleAsset(asset)}
                                  className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                                  
                                />
                                <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" strokeWidth="1">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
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
                 
                    <PieChart  width={200} height={200}>
                      <Pie
                        data={[
                          { name: "Crypto", value: 25, fill: "#f97316" },
                          { name: "Stocks", value: 17, fill: "#16a34a" },
                          { name: "Consumer Tech", value: 11, fill: "#111827" },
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

export default function Portfolios() {
  const [portfolios, setPortfolios] = useState(mockPortfolios);
  const [isCreating, setIsCreating] = useState(false);
  const [newPortfolioName, setNewPortfolioName] = useState("");
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(
    null
  );

  const handleCreatePortfolio = () => {
    if (newPortfolioName.trim()) {
      const newPortfolio: Portfolio = {
        id: Date.now().toString(),
        name: newPortfolioName,
        value: 50000,
        dayChange: 0,
        dayChangePercent: 0,
        assets: 0,
        performance: [],
      };
      setPortfolios([...portfolios, newPortfolio]);
      setNewPortfolioName("");
      setIsCreating(false);
    }
  };

  if (selectedPortfolio) {
    return (
      <PortfolioDetails
        portfolio={selectedPortfolio}
        onBack={() => setSelectedPortfolio(null)}
      />
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Portfolios</h2>
          <p className="text-sm text-muted-foreground">
            Manage your investment portfolios
          </p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus size={18} />
              New Portfolio
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Portfolio</DialogTitle>
              <DialogDescription>
                Enter a name for your new portfolio
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="portfolio-name">Portfolio Name</Label>
                <Input
                  id="portfolio-name"
                  placeholder="e.g., Tech Stocks Portfolio"
                  value={newPortfolioName}
                  onChange={(e) => setNewPortfolioName(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && handleCreatePortfolio()
                  }
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsCreating(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleCreatePortfolio} className="flex-1">
                  Create
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolios.map((portfolio) => (
          <Card
            key={portfolio.id}
            className="hover:border-primary/50 transition"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{portfolio.name}</CardTitle>
                  <CardDescription>{portfolio.assets} assets</CardDescription>
                </div>
                <button
                  type="button"
                  className="text-muted-foreground hover:text-destructive transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-3xl font-bold text-foreground">
                  ${portfolio.value.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  {portfolio.dayChange >= 0 ? (
                    <>
                      <TrendingUp className="text-emerald-600" size={18} />
                      <span className="text-emerald-600">
                        +${Math.abs(portfolio.dayChange).toLocaleString()} (
                        {portfolio.dayChangePercent}%)
                      </span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="text-rose-600" size={18} />
                      <span className="text-rose-600">
                        -${Math.abs(portfolio.dayChange).toLocaleString()} (
                        {portfolio.dayChangePercent}%)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="h-40 -mx-6 px-6">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={portfolio.performance}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="var(--color-border)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="date"
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: "0.75rem" }}
                    />
                    <YAxis
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: "0.75rem" }}
                      hide
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-background)",
                        border: "1px solid var(--color-border)",
                      }}
                      formatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="var(--color-primary)"
                      dot={false}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex gap-2">
              
                <Button
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={() => setSelectedPortfolio(portfolio)}
                >
                  <BarChart3 size={16} />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
