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
    partiallyFilledTrades: number,
    successfulTrades: number,
    cancelledTrades: number,
    rejectedTrades: number
}

export type PortfolioDetailResponseDTO = 
 {
    portfolioId: string,
    portfolioName: string,
    totalTrades: number,
    pendingTrades: number,
    openTrades: number,
    filledTrades: number,
    successfulTrades: number,
    cancelledTrades: number,
    failedTrades: number,
    trades: [
      {
        tradeId: string,
        orderId: string,
        exchangeTradeId: string,
        stockId: string,
        stockTicker: string,
        stockName: string,
        side: string,
        type: string,
        status: string,
        quantity: number,
        price: number,
        totalValue: number,
        exchange: string,
        portfolioId: string,
        portfolioName: string,
      createdAt: string,
        updatedAt: string
      }
    ]
  }

  export type PortfoliosResponseDTO =  {
      id: string,
      name: string,
      dscription: string,
      target: string,
      createdAt: string,
      updatedAt: string,
      stocks: [
        {
          id: string,
          ticker: string
        }
      ]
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

export async function getAllTrades() {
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
  } catch (error) {
    console.log(error);
    return [];
  }
}
export async function getPortfolioDetails({portfolioId }: {portfolioId:string}) {
  try {
    const token = sessionStorage.getItem("token");
    const response = await fetch(`/api/users/portfolio/${portfolioId}/trades`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const results = await response.json();

    console.log(results.data);
    return results.data as PortfolioDetailResponseDTO;
  } catch (error) {
    console.log(error);
    return null;
  }
}
export async function getPortfolios() {
  try {
    const token = sessionStorage.getItem("token");
    const response = await fetch(`api/users/portfolios`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const results = await response.json();

    console.log(results.data);
    return results.data as PortfoliosResponseDTO[];
  } catch (error) {
    console.log(error);
    return null;
  }
}

