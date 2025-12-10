export interface StockDetailsProps {
  stock: {
    symbol: string;
    name: string;
    price: number;
    change: number;
    color: string;
  };
  onBack: () => void;
}