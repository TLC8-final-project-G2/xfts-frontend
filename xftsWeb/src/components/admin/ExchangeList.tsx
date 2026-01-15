import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { getAllExchanges, type Exchange } from "@/lib/apicalls";
import { enableExchange, disableExchange } from "@/api/admin/configureExchange";

export default function ExchangeList() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);


  useEffect(() => {
    async function initialize() {
      setExchanges(await getAllExchanges());
    }
    initialize();
    document.title = "Admin Dashboard - XFTS";
  }, []);

  const handleToggle = async (exchange: Exchange) => {
    setLoadingId(exchange.id);

    try {
      exchange.active ? await disableExchange(exchange.id) : await enableExchange(exchange.id);

      console.log(`Toggled exchange with id: ${exchange.id}`);

      setExchanges((prev) =>
        prev.map((e) =>
          e.id === exchange.id ? { ...e, active: !e.active } : e
        )
      );
    } catch (err) {
      console.error("Failed to toggle exchange", err);
    } finally {
      setLoadingId(null);
    }
  };


  return (
    <div>
      <Card className="w-full">
        <CardTitle className="font-bold text-2xl text-foreground pl-6">
          Exchanges
        </CardTitle>
        <CardContent>
          <div className="space-y-4">
            {exchanges.map((exchange) => {
              return (
                <div key={exchange.id} className="flex items-center space-x-4">
                  <div className="flex justify-between w-full items-center">
                    <div className="flex space-x-2">
                      <span className="bg-amber-300 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold">
                        {exchange.name[0]}
                        {exchange.name[exchange.name.length - 1]}
                      </span>
                      <Label htmlFor={`switch-${exchange.id}`}>
                        {exchange.name}
                      </Label>
                    </div>
                    <Switch
                      id={`switch-${exchange.id}`}
                      checked={exchange.active}
                      disabled={loadingId === exchange.id}
                      onCheckedChange={() => handleToggle(exchange)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
