import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface Order {
  id: string;
  productName: string;
  type: "BUY" | "SELL";
  quantity: number;
  price: number;
  orderType: string;
  status: "OPEN" | "FILLED" | "CANCELLED";
  createdAt: string;
}

const mockOrders: Order[] = [
  {
    id: "1",
    productName: "AAPL",
    type: "BUY",
    quantity: 10,
    price: 182.45,
    orderType: "Limit",
    status: "OPEN",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    productName: "TSLA",
    type: "BUY",
    quantity: 5,
    price: 245.1,
    orderType: "Market",
    status: "FILLED",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "3",
    productName: "BTC",
    type: "SELL",
    quantity: 0.5,
    price: 42105,
    orderType: "Limit",
    status: "CANCELLED",
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

interface EditOrderModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: { quantity: number; price: number }) => void;
}

function EditOrderModal({
  order,
  isOpen,
  onClose,
  onSave,
}: EditOrderModalProps) {
  const [quantity, setQuantity] = useState(order?.quantity || 0);
  const [price, setPrice] = useState(order?.price || 0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setError(null);

    if (quantity <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }

    if (price <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    if (order?.status !== "OPEN") {
      setError("Cannot modify closed or cancelled orders");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(order!.id, { quantity, price });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update order");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !order) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Order</DialogTitle>
          <DialogDescription>Modify your open order details</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Order Info - Read Only */}
          <div>
            <Label className="text-xs font-semibold">Product</Label>
            <Input
              type="text"
              value={order.productName}
              disabled
              className="opacity-50 cursor-not-allowed"
            />
          </div>

          <div>
            <Label className="text-xs font-semibold">Order Type</Label>
            <Input
              type="text"
              value={order.orderType}
              disabled
              className="opacity-50 cursor-not-allowed"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Order type cannot be changed after creation
            </p>
          </div>

          {/* Editable Fields */}
          <div>
            <Label className="text-xs font-semibold">Quantity</Label>
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number.parseInt(e.target.value) || 0))
              }
            />
          </div>

          <div>
            <Label className="text-xs font-semibold">Price</Label>
            <Input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) =>
                setPrice(Math.max(0.01, Number.parseFloat(e.target.value) || 0))
              }
            />
          </div>

          {error && (
            <div className="text-destructive text-sm bg-destructive/10 p-2 rounded">
              {error}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isLoading} className="flex-1">
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [filter, setFilter] = useState<"all" | "OPEN" | "FILLED" | "CANCELLED">(
    "OPEN"
  );
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);

  const editingOrder = editingOrderId
    ? orders.find((o) => o.id === editingOrderId) || null
    : null;

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const handleCancelOrder = (id: string) => {
    if (confirm("Are you sure you want to cancel this order?")) {
      setOrders(
        orders.map((o) => (o.id === id ? { ...o, status: "CANCELLED" } : o))
      );
    }
  };

  const handleModifyOrder = (
    id: string,
    updates: { quantity: number; price: number }
  ) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, ...updates } : o)));
    setEditingOrderId(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your trading orders
          </p>
        </div>
        
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "OPEN", "FILLED", "CANCELLED"] as const).map((status) => (
          <Button
            key={status}
            variant={filter === status ? "default" : "outline"}
            onClick={() => setFilter(status)}
          >
            {status === "all" ? "All Orders" : status}
            {status !== "all" &&
              ` (${orders.filter((o) => o.status === status).length})`}
          </Button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Product
                </th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Type
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Qty
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Price
                </th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Order Type
                </th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Date
                </th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-border hover:bg-muted/50"
                >
                  <td className="py-3 px-4 font-medium">{order.productName}</td>
                  <td className="py-3 px-4 text-center">
                    <Badge
                      variant={order.type === "BUY" ? "default" : "destructive"}
                    >
                      {order.type}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">{order.quantity}</td>
                  <td className="py-3 px-4 text-right font-medium">
                    ${order.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center text-xs">
                    {order.orderType}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Badge
                      variant={
                        order.status === "OPEN"
                          ? "secondary"
                          : order.status === "FILLED"
                            ? "default"
                            : "outline"
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {order.status === "OPEN" && (
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => setEditingOrderId(order.id)}
                          className="text-primary hover:text-primary/80 text-xs font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="text-destructive hover:text-destructive/80 text-xs font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No orders found</p>
          </div>
        )}
      </div>

      {editingOrder && (
        <EditOrderModal
          order={editingOrder}
          isOpen={editingOrderId !== null}
          onClose={() => setEditingOrderId(null)}
          onSave={handleModifyOrder}
        />
      )}
    </div>
  );
}
