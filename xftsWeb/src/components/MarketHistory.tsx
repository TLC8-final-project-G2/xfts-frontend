"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface ExecutionDTO {
  timestamp: string;
  price: number;
  cumulativeQuantity: number;
}

export default function MarketHistory({ product }: { product: string }) {
  const [data, setData] = useState<ExecutionDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/market/${product}/history`);
        const json = await res.json();

        const formatted = json.map((d: ExecutionDTO) => ({
          ...d,
          time: new Date(d.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        }));
        
        setData(formatted);
      } catch (error) {
        console.error("Error fetching chart:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [product]);

  return (
    <Card className="w-full h-[400px] flex items-center justify-center">
      {loading ? (
        
        <Loader2 className="h-10 w-10 animate-spin text-gray-500" />
      ) : (
        <CardContent className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor="#0F9D58" stopOpacity={0.8} />
                  <stop offset="90%" stopColor="#B2F7DC" stopOpacity={0.4} />
                </linearGradient>
              </defs>

              <XAxis dataKey="time" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="price"
                stroke="#0F9D58"
                fill="url(#colorPrice)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      )}
    </Card>
  );
}
