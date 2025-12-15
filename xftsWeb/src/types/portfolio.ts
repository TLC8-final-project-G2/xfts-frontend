export interface Portfolio {
    id: string,
    name: string,
    description: string,
    target: string,
    createdAt: string,
    updatedAt:string ,
    stocks: [
      {
        id: string,
        ticker: string
      }
    ]
  
}

export interface NewPortfolio {
  name: string,
  description: string,
  target: string,
}