import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { getAllCustomers, type Customer } from "@/lib/apicalls";

const mockCustomers = [
    { id: "1", name: "John Doe", email: "john@example.com", isActive: true, portfolios: ["Growth", "Finance","Fire"], pnl:"40%", orders:4, joined: "2024-01-15" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", isActive: true, portfolios: ["Health", "Fire"],pnl:"40%", orders:4, joined: "2024-01-20" },
    { id: "3", name: "Bob Johnson", email: "bob@example.com", isActive: false, portfolios: ["Growth", "Finance","Fire"], pnl:"70%", orders:4,joined: "2024-02-01" },
    { id: "4", name: "Alice Williams", email: "alice@example.com", isActive: true,portfolios: ["Growth", "Finance","Fire"],pnl:"40%", orders:4, joined: "2024-02-10" },
    { id: "5", name: "Michael Brown", email: "michael@example.com", isActive: true,portfolios: ["Growth", "Finance","Fire"],pnl:"-20%", orders:4, joined: "2024-02-15" },

];



export default function Customers() {
    const [isViewingPortfolios, setIsViewingPortfolios] = useState(false)
    const [viewingCustomerId, setViewingCustomerId] = useState<string>();

    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(()=>{

       const initialize = async ()=>{
        setCustomers(await getAllCustomers())
       }
       initialize()
    },[]) 
    const currentCustomer = mockCustomers.find(c => c.id === viewingCustomerId);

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
                                    <th className="px-6 py-3 text-left font-semibold">Name</th>
                                    <th className="px-6 py-3 text-left font-semibold">Email</th>
                                    <th className="px-6 py-3 text-left font-semibold">Status</th>
                                    <th className="px-6 py-3 text-left font-semibold">Portfolios</th>
                                    <th className="px-6 py-3 text-left font-semibold">PnL</th>
                                    <th className="px-6 py-3 text-left font-semibold">Trades</th>
                                    <th className="px-6 py-3 text-left font-semibold">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map((customer) => (
                                    <tr key={customer.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4">{customer.username}</td>
                                        <td className="px-6 py-4">{customer.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${customer.openOrderCount ? 'text-green-700' : ' text-red-700'}`}>
                                                {customer.openOrderCount ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Dialog open={isViewingPortfolios} onOpenChange={setIsViewingPortfolios}>
                                                <DialogTrigger asChild>
                                                    <Button variant={"ghost"} className="bg-transparent" onClick={()=> setViewingCustomerId(customer.id)}>
                                                        {customer.portfolioCount}
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>

                                                        {currentCustomer?.name}'s Portfolios
                                                        </DialogTitle>
                                                        <DialogDescription>
                                                            Here are {currentCustomer?.name}'s Portfolios
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    {
                                                        currentCustomer?.portfolios.map(p => 
                                                            <div>
                                                                {p}
                                                            </div>
                                                        )
                                                    }
                                                    <div className="flex gap-2">
                                                        <Button
                                                        variant="outline"
                                                        onClick={() => setIsViewingPortfolios(false)}
                                                        className="flex-1"
                                                        >
                                                        Close
                                                        </Button>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </td>
                                        <td className="px-6 py-4">{customer.portfolioCount}</td>
                                        <td className="px-6 py-4">{customer.role}</td>
                                        <td className="px-6 py-4">{customer.balance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
           
        </div>
    );
}