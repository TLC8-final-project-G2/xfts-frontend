export interface SellStockProps{
  "type": "LIMIT" | "MARKET",
  "side": "BUY" | "SELL",
  "quantity": number,
  "price"?: number,
  "product": string,
  "clientId": string,
  "portfolioId"?: string
}