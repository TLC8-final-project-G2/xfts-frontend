"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import { TrendingUp, TrendingDown, Edit2, X } from "lucide-react";
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogFooter,} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import type { HistoricalTrade } from "@/types/historicalTrade";
import type { Order } from "@/types/userOrders";
import { getUserOrders, getUserOrderTrades } from "@/api/orders/getAllOrders";

interface EditOrderModalProps {
  trade: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<HistoricalTrade>) => void;
}

function EditTradeModal({
  trade,
  isOpen,
  onClose,
  onSave,
}: EditOrderModalProps) {
  const [quantity, setQuantity] = useState(trade?.quantity || 0);
  const [price, setPrice] = useState(trade?.price || 0);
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
          <DialogTitle>Edit Trade - {trade.stockTicker!}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-xs font-semibold mb-2">Symbol</Label>
            <Input
              type="text"
              value={trade.stockTicker}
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
  const [orders, setOrders] = useState<any[]>([]); 
  const [trades, setTrades] = useState<HistoricalTrade[]>([]);
  const [searchSymbol, setSearchSymbol] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterSide, setFilterSide] = useState<string>("all");
  const [editingTradeId, setEditingTradeId] = useState<string | null>(null);

  const editingTrade = editingTradeId
    ? orders.find((t) => t.id === editingTradeId) || null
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

  const stats = {
    total: orders.length,
    successful: orders.filter((t) => t.status === "SUCCESSFUL").length,
    cancelled: orders.filter((t) => t.status === "CANCELLED").length,
    failed: orders.filter((t) => t.status === "FAILED").length,
    open: orders.filter((t)=> t.status === "OPEN").length,
    filled: orders.filter((t)=> t.status === "FILLED").length
  };

  const handleCancelTrade = (id: string) => {
    if (confirm("Are you sure you want to cancel this trade?")) {
      setOrders(
        orders.map((t) =>
          t.id === id && t.status !== "CANCELLED"
            ? { ...t, status: "CANCELLED" as const }
            : t
        )
      );
    }
  };

  const handleModifyTrade = (id: string, updates: Partial<HistoricalTrade>) => {
    setOrders(orders.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    setEditingTradeId(null);
  };
  
  useEffect(() => {
    async function fetchOrders() {
      try {
        const userOrders = await getUserOrders();
        setOrders(userOrders.data);
        
        // const tradesData = await Promise.all(
        //   userOrders.map(async (order: { id: string }) => {
        //     const orderTrades = await getUserOrderTrades(order.id); 
        //     return orderTrades;
        //   })
        // );
        
        // setTrades(tradesData.flat());
      } catch (error) {
        console.error("Failed to fetch orders or trades:", error);
      }
    }

    fetchOrders();
  }, []);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Trade History</h2>
        <p className="text-sm text-muted-foreground">
          View all your past trading activity
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Trades</p>
            <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Open</p>
            <p className="text-2xl font-bold text-blue-600">{stats.open}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Filled</p>
            <p className="text-2xl font-bold text-amber-600">{stats.filled}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Successful</p>
            <p className="text-2xl font-bold text-green-600">
              {stats.successful}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Cancelled</p>
            <p className="text-2xl font-bold text-zinc-500">
              {stats.cancelled}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Failed</p>
            <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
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
                <th className="px-6 py-3 text-left font-semibold">Status</th>
                <th className="px-6 py-3 text-left font-semibold">Date</th>
                <th className="px-6 py-3 text-center font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-border hover:bg-muted/50 transition"
                >
                  <td className="px-6 py-3 font-semibold">{order.stockTicker}</td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={order.side === "BUY" ? "default" : "secondary"}
                    >
                      {order.side}
                    </Badge>
                  </td>
                  <td className="px-6 py-3">{order.quantity}</td>
                  <td className="px-6 py-3">
                    ${order.price}
                  </td>
                  <td className="px-6 py-3">
                    {(order.price * order.quantity)}
                  </td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={
                        order.status === "SUCCESSFUL"
                          ? "secondary"
                          : order.status === "CANCELLED"
                            ? "outline"
                            : "destructive"
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">
                    {order.createdAt}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingTradeId(order.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit2 size={16} />
                      </Button>
                      {order.status !== "CANCELLED" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancelTrade(order.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X size={16} />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {orders.length === 0 && (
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
