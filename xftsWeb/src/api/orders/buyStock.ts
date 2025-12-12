import { apiFetch } from "../base";

interface BuyStockRequestBody{
  "type": string,
  "side": string,
  "quantity": Number,
  "price": Number,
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
                'Authorization' : `Bearer eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiUk9MRV9VU0VSIiwic3ViIjoiam9obiIsImlhdCI6MTc2NTU1NjM2NSwiZXhwIjoxNzY1OTg4MzY1fQ.hu2I5pnogfqTWLEXr6bFMoqpDuQGMgcTeOqc5gHjkLQ`
            },
            body: JSON.stringify(requestBody),
        }
    )

};