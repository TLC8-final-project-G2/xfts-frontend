export type Customer = {
  id: string;
  username: string;
  email: string;
  role: string;
  balance: number;
  portfolioCount: number;
  tradeCount: number;
  openOrderCount: number;
};

export type Trade = {
  id: string;
  status: string;
  price: number;
  side: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  portfolioId: string;
  quantity: number;
  stockTicker: string;
  exchange: string;
  exchangeTradeId: string;
  stockId: string;
  orderId: string;
  clientId: string;
  clientUsername: string;
};

export type Exchange = {
  id: string;
  name: string;
  url: string;
  active: boolean;
};

export type Summary = {
   totalTrades: number,
    openTrades: number,
    filledTrades: number,
    successfulTrades: number,
    canceledTrades: number,
    failedTrades: number
}


export async function getAllCustomers() {
  try {
    const token = sessionStorage.getItem("token");
    const response = await fetch("/api/users/admin/customers", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response);
    const results = await response.json();

    return results.data as Customer[];
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getAlltrades() {
  try {
    const token = sessionStorage.getItem("token");
    const response = await fetch("/api/users/admin/trades", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response);
    const results = await response.json();

    return results.data as Trade[];
    console.log(results);
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getAllExchanges() {
  try {
    const token = sessionStorage.getItem("token");
    const response = await fetch("/api/users/admin/exchanges", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const results = await response.json();

    return results.data as Exchange[];
    console.log(results);
  } catch (error) {
    console.log(error);
    return [];
  }
}
