import { apiFetch } from "../base";

export const getCustomerPortfolios = (customerId : string) => {
  return apiFetch(`/users/admin/customers/${customerId}/portfolios`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};

export const getCustomerTrades = (customerId : string) => {
  return apiFetch(`/users/admin/customers/${customerId}/trades`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};

export const getOpenCustomerOrders = (customerId : string) => {
  return apiFetch(`/users/admin/customers/${customerId}/open-orders`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};

export const getCustomerPnL = (customerId : string) => {
  return apiFetch(`/users/admin/customers/${customerId}/profit-loss`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};