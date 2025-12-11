const mockCustomers = [
    { id: 1, name: "John Doe", email: "john@example.com", isActive: true, joined: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", isActive: true, joined: "2024-01-20" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", isActive: false, joined: "2024-02-01" },
    { id: 4, name: "Alice Williams", email: "alice@example.com", isActive: true, joined: "2024-02-10" },
    { id: 5, name: "Michael Brown", email: "michael@example.com", isActive: true, joined: "2024-02-15" },

];

export default function Customers() {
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
                                    <th className="px-6 py-3 text-left font-semibold">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {mockCustomers.map((customer) => (
                                    <tr key={customer.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4">{customer.name}</td>
                                        <td className="px-6 py-4">{customer.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${customer.isActive ? 'text-green-700' : ' text-red-700'}`}>
                                                {customer.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{customer.joined}</td>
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