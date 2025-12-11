import type { Exchange } from "@/types/exchange";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
// import { ToggleRight, ToggleLeft } from "lucide-react";
import { useState } from "react";
import { Label } from "../ui/label";
import { mockExchanges } from "@/types/mockData";



export default function ExchangeList(){
    const [exchanges, setExchanges] = useState<Exchange[]>(mockExchanges);

    const handleToggle = (id: number) => {
        console.log(`Toggled exchange with id: ${id}`);
        setExchanges(prev =>
            prev.map(exchange =>
                exchange.id === id ? { ...exchange, isActive: !exchange.isActive } : exchange
            )
        );
    }

    return (
        <div>
            <Card className="">
                <CardTitle className="font-bold text-2xl text-foreground pl-6">Exchanges</CardTitle>
                <CardContent>
                    <div className="space-y-4">
                        {
                            exchanges.map(exchange => {

                                return(
                                    
                                    <div key={exchange.id} className="flex items-center space-x-4">
                                        <div className="flex justify-between w-full items-center">
                                            <div className="flex space-x-2">

                                                <span className="bg-amber-300 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold">{exchange.name[0]}</span>
                                                <div className="">

                                                    <Label htmlFor={`switch-${exchange.id}`}>{exchange.name}</Label>
                                                    <p className="text-xs text-gray-500">{exchange.time} ms</p>
                                                    </div>
                                            </div>
                                            <Switch id={`switch-${exchange.id}`} checked={exchange.isActive} onCheckedChange={() => handleToggle(exchange.id)}/>
                                        </div>

                                    </div>
                                )
                            })
                        }

                    </div>
                </CardContent>
            </Card>
        </div>
    );
}