export interface SellStockProps{
  "type": string,
  "side": string,
  "quantity": Number,
  "price"?: Number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}