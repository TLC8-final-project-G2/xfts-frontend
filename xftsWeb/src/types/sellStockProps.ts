export interface SellStockProps{
  "type": "LIMIT" | "MARKET",
  "side": "BUY" | "SELL",
  "quantity": Number,
  "price"?: Number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}