import { apiFetch } from "../base";

interface BuyStockRequestBody{
  "type": string,
  "side": string,
  "quantity": Number,
  "price"?: Number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}



export const useBuyStock = (requestBody: BuyStockRequestBody) => {
    return apiFetch(`/orders/buy`,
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