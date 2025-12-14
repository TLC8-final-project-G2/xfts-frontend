export interface Trade {
  id: string;
  status: string;
  price: number;
  side: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  portfolioId: string | null;
  quantity: number;
  stockTicker: string;
  exchange: string | null;
  exchangeTradeId: string;
  stockId: string | null;
  orderId: string | null;
  clientId: string | null;
  clientUsername: string | null;
}
