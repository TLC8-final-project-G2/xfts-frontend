"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { Summary, Trade } from "@/lib/apicalls";

export default function Orders() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [searchSymbol, setSearchSymbol] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSide, setFilterSide] = useState("all");
  const [summary, setSummary] = useState<Summary | null>();

  useEffect(() => {
    async function loadTrades() {
      try {
        const token = sessionStorage.getItem("token");

        const res = await fetch("/api/users/admin/trades", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await fetch("/api/users/admin/trades/summary", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const json = await res.json();
        const json2 = await data.json();
        setTrades(json.data ?? []);
        setSummary(json2.data ?? null);
      } catch (error) {
        console.error("Failed to load trades", error);
      }
    }

    loadTrades();
  }, []);


  const filteredTrades = trades.filter((trade) => {
    const matchesSymbol = trade.stockTicker
      .toLowerCase()
      .includes(searchSymbol.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || trade.status === filterStatus;

    const matchesSide = filterSide === "all" || trade.side === filterSide;

    return matchesSymbol && matchesStatus && matchesSide;
  });


  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Trade History</h2>
        <p className="text-sm text-muted-foreground mt-3">
          View all trading activity
        </p>
      </div>

      
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Trades</p>
            <p className="text-2xl font-bold text-slate-800">{summary?.totalTrades}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Open</p>
            <p className="text-2xl font-bold text-blue-600">{summary?.openTrades}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Filled</p>
            <p className="text-2xl font-bold text-amber-600">{summary?.filledTrades}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Partially Filled</p>
            <p className="text-2xl font-bold text-green-600">
              {summary?.partiallyFilledTrades}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Cancelled</p>
            <p className="text-2xl font-bold text-zinc-500">
              {summary?.cancelledTrades}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Failed</p>
            <p className="text-2xl font-bold text-red-600">{summary?.rejectedTrades}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Input
          placeholder="Search symbol (AAPL, BTC...)"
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
            <SelectItem value="FILLED">Filled</SelectItem>
            <SelectItem value="SUCCESSFUL">Successful</SelectItem>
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

      {/* -------------------- TABLE -------------------- */}
      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-3 text-left">Symbol</th>
              <th className="px-6 py-3 text-left">Side</th>
              <th className="px-6 py-3 text-left">Quantity</th>
              <th className="px-6 py-3 text-left">Price</th>
              <th className="px-6 py-3 text-left">Total</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-center">Customer</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrades.map((trade) => (
              <tr key={trade.id} className="border-t">
                <td className="px-6 py-3 font-semibold">{trade.stockTicker}</td>
                <td className="px-6 py-3">
                  <Badge
                    variant={trade.side === "BUY" ? "default" : "secondary"}
                  >
                    {trade.side}
                  </Badge>
                </td>
                <td className="px-6 py-3">{trade.quantity}</td>
                <td className="px-6 py-3">${trade.price.toFixed(2)}</td>
                <td className="px-6 py-3">
                  ${(trade.price * trade.quantity).toLocaleString()}
                </td>
                <td className="px-6 py-3">
                  <Badge variant="outline">{trade.status}</Badge>
                </td>
                <td className="px-6 py-3 text-muted-foreground">
                  {new Date(trade.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-3 text-center">
                  {trade.clientUsername}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTrades.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No trades found
          </div>
        )}
      </div>
    </div>
  );
}
