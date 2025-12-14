import { apiFetch } from "../base";

interface SellStockRequestBody{
  "type": string,
  "side": string,
  "quantity": number,
  "price"?: number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}



export const useSellStock = (requestBody: SellStockRequestBody) => {
    return apiFetch(`/orders/sell`,
        {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'Authorization' : `Bearer ${sessionStorage.getItem('token')}`
            },
            body: JSON.stringify(requestBody),
        }
    )

};