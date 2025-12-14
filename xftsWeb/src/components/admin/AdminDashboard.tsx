import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ExchangeList from "./ExchangeList";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { mockCustomers } from "@/types/mockData";
import {
  getAllCustomers,
  getAllExchanges,
  getAlltrades,
  type Customer,
  type Exchange,
  type Trade,
} from "@/lib/apicalls";

interface RecentOrder {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  quantity: number;
  price: number;
  date: string;
  status: "OPEN" | "FILLED" | "CANCELLED";
}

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
  {
    id: "4",
    symbol: "TSLA",
    type: "BUY",
    quantity: 5,
    price: 245.1,
    date: "Yesterday",
    status: "FILLED",
  },
  {
    id: "5",
    symbol: "BTC",
    type: "SELL",
    quantity: 0.5,
    price: 42105,
    date: "2 days ago",
    status: "OPEN",
  },
];

export default function EnhancedDashboard() {
  const navigate = useNavigate();

  const [trades, setTrades] = useState<Trade[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [exchanges, setExchanges] = useState<Exchange[]>([]);

  useEffect(() => {
    async function initialize() {
      setTrades(await getAlltrades());
      setExchanges(await getAllExchanges());
      setCustomers(await getAllCustomers());
    }
    initialize();
    document.title = "Admin Dashboard - XFTS";
  }, []);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Welcome back! Here's your system overview
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="space-y-2">
            <p className="text-2xl font-bold text-slate-800">5</p>
            <p className="text-sm  text-muted-foreground">Total Trades</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <p className="text-2xl font-bold text-blue-600">45</p>
            <p className="text-sm text-muted-foreground">Active Customers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <p className="text-2xl font-bold text-green-600">$4.2M</p>
            <p className="text-sm text-muted-foreground">Volume(24h)</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <p>Recent Orders</p>
              <p
                className="text-sm text-blue-700 font-normal"
                onClick={() => navigate("/admin-trades")}
              >
                View All
              </p>
            </CardTitle>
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
        {/* Charts Section */}
        <div className="space-y-6">
          <ExchangeList />
          {/* Portfolio Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Top Customers</CardTitle>
              <CardDescription
                className="text-blue-700"
                onClick={() => navigate("/admin-customers")}
              >
                View All
              </CardDescription>
            </CardHeader>
            <CardContent>
              {customers.slice(0, 3).map((customer) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors mb-2"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold ${
                        customer.openOrderCount
                          ? "bg-emerald-600"
                          : "bg-gray-600"
                      }`}
                    >
                      {customer.username.split(" ")[0][0]}{" "}
                      {customer.username.split(" ")[1][0]}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">
                        {customer.username}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {customer.balance ? "Active" : "Inactive"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
