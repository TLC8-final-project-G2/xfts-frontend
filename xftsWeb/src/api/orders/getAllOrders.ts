import { apiFetch } from "../base";

export const getUserOrders = () => {
  return apiFetch(`/users/orders`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};

export const getUserOrderTrades = (id:string) => {
  return apiFetch(`/orders/trade/${id}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  )
};



