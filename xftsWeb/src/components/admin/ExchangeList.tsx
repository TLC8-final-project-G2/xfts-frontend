import type { Exchange } from "@/types/exchange";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
// import { ToggleRight, ToggleLeft } from "lucide-react";
// import { useState } from "react";
import { Label } from "../ui/label";



export default function ExchangeList(){
    const mockExchanges: Exchange[] = [
        {
            id:1,
            name: "Exchange 1",
            isActive: true
        },
        {
            id:2,
            name: "Exchange 2",
            isActive: false
        }
    ]

    // const [selectedExchange, setSelectedExchange] = useState<Exchange>()
    // const [activeExchange, setActiveExchange] = useState()
    return (
        <div>
            
            <h3 className="text-3xl font-bold text-foreground">Exchanges</h3>

            <Card className="w-fit">
                <CardContent>
                    <div className="space-y-4">
                        {
                            mockExchanges.map(exchange => {
                                return(

                                    <div className="flex items-center space-x-4">

                                        <Label>{exchange.name}</Label>
                                        <Switch checked={exchange.isActive} onCheckedChange={() => exchange.isActive = !exchange.isActive}/>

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