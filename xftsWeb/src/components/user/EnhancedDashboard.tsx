import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Eye,
  EyeOff,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface PortfolioSummary {
  totalValue: number;
  dayChange: number;
  dayChangePercent: number;
  weekChange: number;
}

interface WatchlistItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

interface RecentOrder {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  quantity: number;
  price: number;
  date: string;
  status: "OPEN" | "FILLED" | "CANCELLED";
}

const portfolioData = {
  totalValue: 42593,
  dayChange: 1245.32,
  dayChangePercent: 3.02,
  weekChange: 2150,
};

const chartData = [
  { date: "Mon", value: 40000 },
  { date: "Tue", value: 41200 },
  { date: "Wed", value: 40800 },
  { date: "Thu", value: 41500 },
  { date: "Fri", value: 42100 },
  { date: "Sat", value: 42593 },
];

const allocationData = [
  { name: "Stocks", value: 45, color: "#3b82f6" },
  { name: "Crypto", value: 30, color: "#f97316" },
  { name: "Bonds", value: 15, color: "#10b981" },
  { name: "Cash", value: 10, color: "#6b7280" },
];

const watchlist: WatchlistItem[] = [
  { symbol: "AAPL", price: 182.45, change: 2.15, changePercent: 1.2 },
  { symbol: "TSLA", price: 245.1, change: -1.85, changePercent: -0.75 },
  { symbol: "NVDA", price: 485.0, change: 3.2, changePercent: 0.66 },
];

const recentOrders: RecentOrder[] = [
  {
    id: "1",
    symbol: "AAPL",
    type: "BUY",
    quantity: 10,
    price: 182.45,
    date: "Today",
    status: "FILLED",
  },
  {
    id: "2",
    symbol: "TSLA",
    type: "BUY",
    quantity: 5,
    price: 245.1,
    date: "Yesterday",
    status: "FILLED",
  },
  {
    id: "3",
    symbol: "BTC",
    type: "SELL",
    quantity: 0.5,
    price: 42105,
    date: "2 days ago",
    status: "OPEN",
  },
];

export default function EnhancedDashboard() {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back! Here's your investment overview
          </p>
        </div>

      </div>

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Balance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <CardDescription>Current portfolio value</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">
                  {showBalance
                    ? `$${portfolioData.totalValue.toLocaleString()}`
                    : "••••••"}
                </span>
              </div>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {showBalance ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {portfolioData.dayChange >= 0 ? (
                <>
                  <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm text-emerald-600 font-medium">
                    +${portfolioData.dayChange.toLocaleString()} (
                    {portfolioData.dayChangePercent}%)
                  </span>
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-4 h-4 text-rose-600" />
                  <span className="text-sm text-rose-600 font-medium">
                    -${Math.abs(portfolioData.dayChange).toLocaleString()} (
                    {portfolioData.dayChangePercent}%)
                  </span>
                </>
              )}
              <span className="text-xs text-muted-foreground">Today</span>
            </div>
          </CardContent>
        </Card>

        {/* Week Performance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Week Performance
            </CardTitle>
            <CardDescription>7-day change</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-emerald-600">
              +${portfolioData.weekChange.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">
              Average daily gain: ${(portfolioData.weekChange / 7).toFixed(2)}
            </div>
          </CardContent>
        </Card>

        {/* Buying Power */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Buying Power</CardTitle>
            <CardDescription>Available to trade</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">$12,450.00</div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary rounded-full h-2 w-3/4"></div>
            </div>
            <div className="text-xs text-muted-foreground">
              75% of total capital
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Portfolio Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="var(--color-primary)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--color-primary)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    stroke="var(--color-muted-foreground)"
                  />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-background)",
                      border: "1px solid var(--color-border)",
                    }}
                    formatter={(value) => `$${value.toLocaleString()}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="var(--color-primary)"
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Allocation Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
            <CardDescription>Portfolio breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {allocationData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Watchlist and Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Watchlist */}
        <Card>
          <CardHeader>
            <CardTitle>Watchlist</CardTitle>
            <CardDescription>Your tracked assets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {watchlist.map((item) => (
                <div
                  key={item.symbol}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-semibold text-sm">{item.symbol}</div>
                    <div className="text-xs text-muted-foreground">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-sm font-medium flex items-center justify-end gap-1 ${
                        item.change >= 0 ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {item.change >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {item.changePercent >= 0 ? "+" : ""}
                      {item.changePercent}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.change >= 0 ? "+" : ""}
                      {item.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Your latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold ${
                        order.type === "BUY" ? "bg-emerald-600" : "bg-rose-600"
                      }`}
                    >
                      {order.type === "BUY" ? "B" : "S"}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">
                        {order.type} {order.quantity} {order.symbol}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {order.date}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">
                      ${(order.quantity * order.price).toFixed(2)}
                    </div>
                    <div
                      className={`text-xs font-medium ${
                        order.status === "FILLED"
                          ? "text-emerald-600"
                          : order.status === "OPEN"
                            ? "text-yellow-600"
                            : "text-muted-foreground"
                      }`}
                    >
                      {order.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
