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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ExecutionDTO {
  timestamp: string;
  price: number;
  cumulativeQuantity: number;
}

const mockHistory: ExecutionDTO[] = [
  { "timestamp": "2025-12-09T10:00:00Z", "price": 0.00, "cumulativeQuantity": 6 },
  { "timestamp": "2025-12-09T10:00:05Z", "price": 10.12, "cumulativeQuantity": 3 },
  { "timestamp": "2025-12-09T10:00:10Z", "price": 20.18, "cumulativeQuantity": 4 },
  { "timestamp": "2025-12-09T10:00:15Z", "price": 30.30, "cumulativeQuantity": 2 },
  { "timestamp": "2025-12-09T10:00:20Z", "price": 40.22, "cumulativeQuantity": 7 },
  { "timestamp": "2025-12-09T10:00:25Z", "price": 50.40, "cumulativeQuantity": 1 },
  { "timestamp": "2025-12-09T10:00:30Z", "price": 60.33, "cumulativeQuantity": 9 },
  { "timestamp": "2025-12-09T10:00:35Z", "price": 80.50, "cumulativeQuantity": 4 },
  { "timestamp": "2025-12-09T10:00:40Z", "price": 88.41, "cumulativeQuantity": 6 },
  { "timestamp": "2025-12-09T10:00:45Z", "price": 100.55, "cumulativeQuantity": 5 },

  { "timestamp": "2025-12-09T10:00:50Z", "price": 150.60, "cumulativeQuantity": 8 },
  { "timestamp": "2025-12-09T10:00:55Z", "price": 100.72, "cumulativeQuantity": 2 },
  { "timestamp": "2025-12-09T10:01:00Z", "price": 120.68, "cumulativeQuantity": 7 },
  { "timestamp": "2025-12-09T10:01:05Z", "price": 150.80, "cumulativeQuantity": 1 },
  { "timestamp": "2025-12-09T10:01:10Z", "price": 150.85, "cumulativeQuantity": 3 },
  { "timestamp": "2025-12-09T10:01:15Z", "price": 150.90, "cumulativeQuantity": 6 },
  { "timestamp": "2025-12-09T10:01:20Z", "price": 150.72, "cumulativeQuantity": 2 },
  { "timestamp": "2025-12-09T10:01:25Z", "price": 150.66, "cumulativeQuantity": 9 },
  { "timestamp": "2025-12-09T10:01:30Z", "price": 150.78, "cumulativeQuantity": 3 },
  { "timestamp": "2025-12-09T10:01:35Z", "price": 150.70, "cumulativeQuantity": 4 },

  { "timestamp": "2025-12-09T10:01:40Z", "price": 150.62, "cumulativeQuantity": 5 },
  { "timestamp": "2025-12-09T10:01:45Z", "price": 150.50, "cumulativeQuantity": 6 },
  { "timestamp": "2025-12-09T10:01:50Z", "price": 150.55, "cumulativeQuantity": 8 },
  { "timestamp": "2025-12-09T10:01:55Z", "price": 150.48, "cumulativeQuantity": 2 },
  { "timestamp": "2025-12-09T10:02:00Z", "price": 150.52, "cumulativeQuantity": 7 }
];

export default function MarketHistory() {
  const [data, setData] = useState<ExecutionDTO[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // --- CHANGE 1: The Promise resolves with the data array itself
        const dataArray:ExecutionDTO[] = await new Promise((resolve) => {
          setTimeout(() => resolve(mockHistory), 500);
        });

        // --- CHANGE 2: Remove the problematic line ---
        // const json = await res.json(); // <-- THIS LINE IS WRONG AND CAUSES THE ERROR

        // --- CHANGE 3: Use the resolved 'dataArray' immediately ---
        const formatted = dataArray.map((d /*: ExecutionDTO*/) => ({
          ...d,
          time: new Date(d.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        }));

        setData(formatted);
      } catch (error) {
        console.error("Error fetching chart:", error);
      }
    };

    fetchData();
  }, []);

  //   useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         // const res = await fetch("http://localhost:8083/api/market/AAPL/chart");
  //           
  //         const json = await res.json();

  //         // Convert timestamps -> readable labels
  //         const formatted = json.map((d: ExecutionDTO) => ({
  //           ...d,
  //           time: new Date(d.timestamp).toLocaleTimeString([], {
  //             hour: "2-digit",
  //             minute: "2-digit",
  //           }),
  //         }));

  //         setData(formatted);
  //       } catch (error) {
  //         console.error("Error fetching chart:", error);
  //       }
  //     };

  //     fetchData();
  //   }, []);

  return (
    <Card className="w-full h-[400px]">
  
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="10%" stopColor="#4f46e5" stopOpacity={0.8} />
                <stop offset="90%" stopColor="#4f46e5" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <XAxis dataKey="time" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="price"
              stroke="#4f46e5"
              fill="url(#colorPrice)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
