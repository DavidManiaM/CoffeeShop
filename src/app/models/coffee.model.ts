export type CoffeeCategory =
  | 'espresso'
  | 'pour-over'
  | 'cold-brew'
  | 'signature'
  | 'seasonal';

export interface Coffee {
  id: number;
  name: string;
  description: string;
  price: number;
  category: CoffeeCategory;
  imageUrl: string;
  featured: boolean;
}

export interface CartItem {
  coffee: Coffee;
  quantity: number;
}
