import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { getAllCustomers, type Customer } from "@/lib/apicalls";
import { getCustomerPortfolios, getCustomerTrades, getOpenCustomerOrders, getCustomerPnL } from "@/api/admin/adminCustomerManagement";
import type { Portfolio } from "@/types/userPortfolio";
import type { Trade } from "@/lib/apicalls";
import type { Order } from "@/types/userOrders";


interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface Pnl{
    "totalProfit": number,
    "totalLoss": number,
    "netProfitLoss": number,
    "totalTrades": number,
    "profitableTrades": number,
    "losingTrades": number
}

export default function Customers() {
    const [isViewingPortfolios, setIsViewingPortfolios] = useState(false);
    const [viewingCustomerId, setViewingCustomerId] = useState<string>();
    const [portfolios, setPortfolios] = useState<Portfolio[]>([]);

    const [trades, setTrades] = useState<Trade[]>([]);
    const [isViewingTrades, setIsViewingTrades] = useState(false);

    const [openOrders, setOpenOrders] = useState<Order[]>([]);
    const [isViewingOpenOrders, setIsViewingOpenOrders] = useState(false);

    const [pnl, setPnl] = useState<Pnl>();
    const [isViewingPnl, setIsViewingPnl] = useState(false);


    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(()=>{

       const initialize = async ()=>{
        setCustomers(await getAllCustomers())
       }
       initialize()
    },[]);

    const currentCustomer = customers.find(c => c.id === viewingCustomerId);

    const getUserPortfolios = async (customerId: string) => {
        if (!sessionStorage.getItem('userId')){
            return
        }

        try {
            console.log("customer: ", customerId);
            const response: ApiResponse<Portfolio[]> = await getCustomerPortfolios(customerId);
            setPortfolios(response.data)
            console.log(response)
        } catch (err) {
            console.error(err);
        }

    };

    const getUserTrades = async (customerId: string) => {
        if (!sessionStorage.getItem('userId')) return;

        try {
            const response: ApiResponse<Trade[]> = await getCustomerTrades(customerId);
            setTrades(response.data);
            console.log(response)
        } catch (err) {
            console.error(err);
        }
    };

    const getUserOpenOrders = async (customerId: string) => {
        if (!sessionStorage.getItem('userId')) return;

        try {
            const response: ApiResponse<Order[]> = await getOpenCustomerOrders(customerId);
            setOpenOrders(response.data);
            console.log(response)
        } catch (err) {
            console.error(err);
        }
    };

    const getUserPnl = async (customerId: string) => {
        if (!sessionStorage.getItem('userId')) return;

        try {
            const response: ApiResponse<Pnl> = await getCustomerPnL(customerId);
            setPnl(response.data);
            console.log(response)
        } catch (err) {
            console.error(err);
        }
    };



    useEffect(() => {
        if (!isViewingPortfolios || !viewingCustomerId) return;

        getUserPortfolios(viewingCustomerId);
    }, [isViewingPortfolios, viewingCustomerId]);

    useEffect(() => {
        if (!isViewingTrades || !viewingCustomerId) return;

        getUserTrades(viewingCustomerId);
    }, [viewingCustomerId, isViewingTrades]);

    useEffect(() => {
        if (!isViewingOpenOrders || !viewingCustomerId) return;

        getUserOpenOrders(viewingCustomerId);
    }, [viewingCustomerId, isViewingOpenOrders]);

    useEffect(() => {
        if (!isViewingPnl || !viewingCustomerId) return;

        getUserPnl(viewingCustomerId);
    }, [viewingCustomerId, isViewingPnl]);

    
    return (
        <div className="p-6">
            <div className="flex items-center justify-between">
                <div className="w-full">
                    <h1 className="text-3xl font-bold text-foreground">All Customers</h1>
                    <p className="text-sm text-muted-foreground mt-3">View all customer details</p>
                    <div className="w-full mt-10 border border-border rounded-lg overflow-hidden">

                        <table className="w-full text-sm justify-between">
                            <thead>
                                <tr className="border-b border-border bg-muted">
                                    <th className="px-6 py-3 text-left font-semibold">Username</th>
                                    <th className="px-6 py-3 text-left font-semibold">Email</th>
                                    <th className="px-6 py-3 text-left font-semibold">Role</th>
                                    <th className="px-6 py-3 text-left font-semibold">Portfolios</th>
                                    <th className="px-6 py-3 text-left font-semibold">Trades</th>
                                    <th className="px-6 py-3 text-left font-semibold">Open Orders</th>
                                    <th className="px-6 py-3 text-left font-semibold">PnL</th>
                                    <th className="px-6 py-3 text-left font-semibold">Balance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map((customer) => (
                                    <tr key={customer.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4">{customer.username}</td>
                                        <td className="px-6 py-4">{customer.email}</td>
                                        <td className="px-6 py-4">{customer.role}</td>
                                        <td className="px-6 py-4">
                                            <Button variant="outline" onClick={() => {setViewingCustomerId(customer.id); setIsViewingPortfolios(true);}} className="hover:cursor-pointer">
                                                {customer.portfolioCount}
                                            </Button>

                                        </td>
                                        <td className="px-6 py-4">
                                            <Button variant="outline" onClick={() => {setViewingCustomerId(customer.id); setIsViewingTrades(true);}} className="hover:cursor-pointer">
                                                {customer.tradeCount}
                                            </Button>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Button variant="outline" onClick={() => {setViewingCustomerId(customer.id); setIsViewingOpenOrders(true);}} className="hover:cursor-pointer">
                                                {customer.openOrderCount}
                                            </Button>

                                        </td>
                                        <td className="px-6 py-4 place-self-center">
                                            <Button variant="outline" onClick={() => {setViewingCustomerId(customer.id); setIsViewingPnl(true);}} className="hover:cursor-pointer">
                                                view
                                            </Button>

                                        </td>
                                        <td className="px-6 py-4 text-green-700">${customer.balance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Dialog open={isViewingPortfolios} onOpenChange={setIsViewingPortfolios}>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>
                                {currentCustomer?.username}'s Portfolios
                            </DialogTitle>
                            </DialogHeader>

                            {portfolios.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No portfolios</p>
                            ) : (
                            portfolios.map(p => (
                                <div key={p.id}>{p.name}</div>
                            ))
                            )}

                            <Button variant={"outline"} onClick={() => setIsViewingPortfolios(false)}>Close</Button>
                        </DialogContent>
                    </Dialog>
                    <Dialog open={isViewingTrades} onOpenChange={setIsViewingTrades}>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>{currentCustomer?.username}'s Trades</DialogTitle>
                            </DialogHeader>

                            {trades.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No trades found</p>
                            ) : (
                            <ul className="space-y-2">
                                {trades.map(trade => (
                                <li key={trade.id} className="border border-border rounded-md p-2 text-sm">
                                    {trade.side} {trade.quantity} shares of {trade.stockTicker} @ {trade.price} ({trade.type})
                                </li>
                                ))}
                            </ul>
                            )}

                            <Button
                            variant="outline"
                            onClick={() => setIsViewingTrades(false)}
                            className="mt-4 w-full"
                            >
                            Close
                            </Button>
                        </DialogContent>
                    </Dialog>   
                    <Dialog open={isViewingOpenOrders} onOpenChange={setIsViewingOpenOrders}>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>{currentCustomer?.username}'s Open Orders</DialogTitle>
                            </DialogHeader>

                            {openOrders.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No Open Orders found</p>
                            ) : (
                            <ul className="space-y-2">
                                {openOrders.map(openOrder => (
                                <li key={openOrder.id} className="border border-border rounded-md p-2 text-sm">
                                    {openOrder.side} {openOrder.quantity} shares of {openOrder.stockTicker} @ {openOrder.price} ({openOrder.type})
                                </li>
                                ))}
                            </ul>
                            )}

                            <Button
                            variant="outline"
                            onClick={() => setIsViewingOpenOrders(false)}
                            className="mt-4 w-full"
                            >
                            Close
                            </Button>
                        </DialogContent>
                    </Dialog>   
                    <Dialog open={isViewingPnl} onOpenChange={setIsViewingPnl}>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>{currentCustomer?.username}'s Profit-Loss Details</DialogTitle>
                            </DialogHeader>
                            
                            <p>Total Profit: {pnl?.totalProfit}</p>
                            <p>Total Loss: {pnl?.totalLoss}</p>
                            <p>Net Profit Loss: {pnl?.netProfitLoss}</p>
                            <p>Total Trades: {pnl?.totalTrades}</p>
                            <p>Losing Trades: {pnl?.losingTrades}</p>
                            <Button
                            variant="outline"
                            onClick={() => setIsViewingPnl(false)}
                            className="mt-4 w-full"
                            >
                            Close
                            </Button>
                        </DialogContent>
                    </Dialog>   
                </div>

            </div>
           
        </div>
    );
}