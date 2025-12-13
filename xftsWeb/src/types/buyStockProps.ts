export interface BuyStockProps{
  "type": string,
  "side": string,
  "quantity": Number,
  "price"?: Number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}

