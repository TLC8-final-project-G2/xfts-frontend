import { useEffect, useRef, useState } from "react";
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
import { Plus, BarChart3, Trash2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { NewPortfolio } from "@/types/portfolio";
import { toast } from "react-toastify";

import { PortfolioDetails } from "./PortfolioDetails";
import {
  getPortfolios,
  getPortfolioDetails,
  type PortfoliosResponseDTO,
  type PortfolioDetailResponseDTO,
} from "@/lib/apicalls";

type PortfolioWithDetails = PortfoliosResponseDTO & {
  totalValue?: number;
  totalPnL?: number;
};

export default function Portfolios() {
  const [portfolios, setPortfolios] = useState<PortfolioWithDetails[] | null>(
    null
  );
  const [isCreating, setIsCreating] = useState(false);

  const [selectedPortfolio, setSelectedPortfolio] =
    useState<PortfolioDetailResponseDTO | null>(null);

  const portfolioName = useRef<HTMLInputElement | null>(null);
  const portfolioDescription = useRef<HTMLInputElement | null>(null);
  const portfolioTarget = useRef<HTMLInputElement | null>(null);

  const handleViewDetails = async (portfolioId: string) => {
    try {
      const details = await getPortfolioDetails({ portfolioId });
      setSelectedPortfolio(details);
    } catch (error) {
      console.error("Failed to load portfolio details", error);
      toast.error("Failed to load portfolio details");
    }
  };

  const handleCreatePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      portfolioName.current?.value.trim() &&
      portfolioDescription.current?.value.trim() &&
      portfolioTarget.current?.value.trim()
    ) {
      const newPortfolio: NewPortfolio = {
        name: portfolioName.current.value,
        description: portfolioDescription.current.value,
        target: portfolioTarget.current.value,
      };

      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch("/api/users/portfolios", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newPortfolio),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        setPortfolios(await getPortfolios());

        toast.success("Portfolio created successfully!", {
          position: "top-right",
          autoClose: 2000,
        });

        setIsCreating(false);
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error("Failed to create portfolio");
      }
    }
  };

  useEffect(() => {
    async function initialize() {
      const data = await getPortfolios();

      const portfoliosWithDetails: PortfolioWithDetails[] = await Promise.all(
        (data ?? []).map(async (p) => {
          const details = await getPortfolioDetails({ portfolioId: p.id });

          const totalValue = details?.trades?.reduce(
            (acc, t) => acc + t.totalValue,
            0
          );

          const totalPnL = 0;

          return { ...p, totalValue, totalPnL };
        })
      );

      setPortfolios(portfoliosWithDetails);
    }
    initialize();
  }, []);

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

            <form onSubmit={handleCreatePortfolio} className="space-y-4">
              <div className="space-y-2">
                <Label>Portfolio Name</Label>
                <Input ref={portfolioName} required />

                <Label>Description</Label>
                <Input ref={portfolioDescription} required />

                <Label>Target</Label>
                <Input ref={portfolioTarget} required />
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreating(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Create
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolios?.map((portfolio) => (
          <Card
            key={portfolio.id}
            className="hover:border-primary/50 transition"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{portfolio.name}</CardTitle>
                  <CardDescription>
                    {portfolio?.stocks?.length} assets
                  </CardDescription>
                </div>
                <button className="text-muted-foreground hover:text-destructive">
                  <Trash2 size={18} />
                </button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Value</p>
                  <p className="text-lg font-semibold">
                    ${portfolio.totalValue?.toLocaleString() ?? 0}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">PnL</p>
                  <p
                    className={`text-lg font-semibold ${
                      portfolio.totalPnL && portfolio.totalPnL >= 0
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    ${portfolio.totalPnL?.toLocaleString() ?? 0}
                  </p>
                </div>
              </div>
            </CardContent>
            <CardContent className="space-y-4">
              <div className="h-40 -mx-6 px-6">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis hide />
                    <YAxis hide />
                    <Tooltip />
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

              <Button
                variant="outline"
                className="w-full gap-2 bg-transparent"
                onClick={() => handleViewDetails(portfolio.id)}
              >
                <BarChart3 size={16} />
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
