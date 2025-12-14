import { apiFetch } from "../base";

interface SellStockRequestBody{
  "type": string,
  "side": string,
  "quantity": Number,
  "price"?: Number,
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