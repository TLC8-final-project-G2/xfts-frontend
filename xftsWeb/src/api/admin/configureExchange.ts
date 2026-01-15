import { apiFetch } from "../base";

export const enableExchange = (exchangeId : string) => {
  return apiFetch(`/users/admin/exchanges/${exchangeId}/enable`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};

export const disableExchange = (exchangeId : string) => {
  return apiFetch(`/users/admin/exchanges/${exchangeId}/disable`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    }
  );
};