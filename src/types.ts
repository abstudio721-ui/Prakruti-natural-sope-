export interface SoapItem {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  description: string;
  ingredients: string[];
  benefits: string;
  weight: string;
}

export interface CartItem {
  soap: SoapItem;
  quantity: number;
}
