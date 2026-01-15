export interface ProductProps{
    product :{
        ask_price: number;
        buy_limit: number;
        ticker: string;
        bid_price: number;
        max_price_shift: number;
        sell_limit: number;
        last_traded_price: number;
    };
     onBack: () => void;
}
