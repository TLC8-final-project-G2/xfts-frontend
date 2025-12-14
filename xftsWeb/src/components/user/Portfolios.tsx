import { useState } from "react";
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
import {
  Plus,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Trash2,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { Portfolio } from "@/types/portfolio";

import { mockPortfolios } from "@/types/mockData";
import { PortfolioDetails } from "./PortfolioDetails";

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
