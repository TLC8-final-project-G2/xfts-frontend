export interface Order {
  id: string;
  orderId: string;
  status: string;
  price: number;
  side: string;
  type: string;
  createdAt: string;
  quantity: number;
  stockTicker: string;
  exchange: string | null;
}