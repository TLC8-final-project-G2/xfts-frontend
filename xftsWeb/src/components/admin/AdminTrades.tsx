"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, TrendingDown, Eye, EyeOff, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogFooter,} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import type { HistoricalTrade } from "@/types/historicalTrade";
import { mockHistory } from "@/types/mockData";

interface EditOrderModalProps {
  trade: HistoricalTrade | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<HistoricalTrade>) => void;
}



const portfolioData = {
  totalValue: 42593,
  dayChange: 1245.32,
  dayChangePercent: 3.02,
  weekChange: 2150,
};

function EditTradeModal({
  trade,
  isOpen,
  onClose,
  onSave,
}: EditOrderModalProps) {
  const [quantity, setQuantity] = useState(trade?.quantity || 0);
  const [price, setPrice] = useState(trade?.executedPrice || 0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setError(null);

    if (quantity <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }

    if (price <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(trade!.id, {
        quantity,
        executedPrice: price,
        totalValue: quantity * price,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update trade");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !trade) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Trade - {trade.symbol}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-xs font-semibold mb-2">Symbol</Label>
            <Input
              type="text"
              value={trade.symbol}
              disabled
              className="opacity-50 cursor-not-allowed"
            />
          </div>

          <div>
            <Label className="text-xs font-semibold mb-2">Side</Label>
            <Input
              type="text"
              value={trade.side}
              disabled
              className="opacity-50 cursor-not-allowed"
            />
          </div>

          <div>
            <Label className="text-xs font-semibold mb-2">Quantity</Label>
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number.parseInt(e.target.value) || 0))
              }
            />
          </div>

          <div>
            <Label className="text-xs font-semibold mb-2">Executed Price</Label>
            <Input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) =>
                setPrice(Math.max(0.01, Number.parseFloat(e.target.value) || 0))
              }
            />
          </div>

          {error && (
            <div className="text-destructive text-sm bg-destructive/10 p-2 rounded">
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function Orders() {
  const [trades, setTrades] = useState<HistoricalTrade[]>(mockHistory);
  const [searchSymbol, setSearchSymbol] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterSide, setFilterSide] = useState<string>("all");
  const [editingTradeId, setEditingTradeId] = useState<string | null>(null);
  const [showBalance, setShowBalance] = useState(true);

  const editingTrade = editingTradeId
    ? trades.find((t) => t.id === editingTradeId) || null
    : null;

  const filteredTrades = trades.filter((trade) => {
    const matchesSymbol = trade.symbol
      .toLowerCase()
      .includes(searchSymbol.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || trade.status === filterStatus;
    const matchesSide = filterSide === "all" || trade.side === filterSide;
    return matchesSymbol && matchesStatus && matchesSide;
  });



  const handleModifyTrade = (id: string, updates: Partial<HistoricalTrade>) => {
    setTrades(trades.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    setEditingTradeId(null);
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Trade History</h2>
        <p className="text-sm text-muted-foreground mt-3">
          View all trading activity
        </p>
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

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <Input
          placeholder="Search symbol (e.g., IBM, AAPL)"
          value={searchSymbol}
          onChange={(e) => setSearchSymbol(e.target.value)}
          className="flex-1"
        />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="OPEN">Open</SelectItem>
            <SelectItem value="SUCCESSFUL">Successful</SelectItem>
            <SelectItem value="FILLED">Filled</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
            <SelectItem value="FAILED">Failed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterSide} onValueChange={setFilterSide}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by side" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sides</SelectItem>
            <SelectItem value="BUY">Buy</SelectItem>
            <SelectItem value="SELL">Sell</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="px-6 py-3 text-left font-semibold">Symbol</th>
                <th className="px-6 py-3 text-left font-semibold">Side</th>
                <th className="px-6 py-3 text-left font-semibold">Quantity</th>
                <th className="px-6 py-3 text-left font-semibold">Price</th>
                <th className="px-6 py-3 text-left font-semibold">Total</th>
                <th className="px-6 py-3 text-left font-semibold">P&L</th>
                <th className="px-6 py-3 text-left font-semibold">Status</th>
                <th className="px-6 py-3 text-left font-semibold">Date</th>
                <th className="px-6 py-3 text-center font-semibold">Customer</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrades.map((trade) => (
                <tr
                  key={trade.id}
                  className="border-b border-border hover:bg-muted/50 transition"
                >
                  <td className="px-6 py-3 font-semibold">{trade.symbol}</td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={trade.side === "BUY" ? "default" : "secondary"}
                    >
                      {trade.side}
                    </Badge>
                  </td>
                  <td className="px-6 py-3">{trade.quantity}</td>
                  <td className="px-6 py-3">
                    ${trade.executedPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-3">
                    ${trade.totalValue.toLocaleString()}
                  </td>
                  <td
                    className={`px-6 py-3 font-semibold flex items-center gap-1 ${trade.pnl > 0 ? "text-green-600" : trade.pnl < 0 ? "text-red-600" : "text-muted-foreground"}`}
                  >
                    {trade.pnl > 0 && <TrendingUp size={14} />}
                    {trade.pnl < 0 && <TrendingDown size={14} />}$
                    {Math.abs(trade.pnl).toFixed(2)}
                  </td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={
                        trade.status === "SUCCESSFUL"
                          ? "secondary"
                          : trade.status === "CANCELLED"
                            ? "outline"
                            : "destructive"
                      }
                    >
                      {trade.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">
                    {trade.executedAt}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-center gap-2">
                      John Doe
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredTrades.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No trades found</p>
          </div>
        )}
      </div>

      {editingTrade && (
        <EditTradeModal
          trade={editingTrade}
          isOpen={editingTradeId !== null}
          onClose={() => setEditingTradeId(null)}
          onSave={handleModifyTrade}
        />
      )}
    </div>
  );
}
