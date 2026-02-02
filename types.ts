
export enum Category {
  PERFUME = 'Alcohol-based Perfume',
  OIL = 'Undiluted Perfume Oil',
  SAMPLE = 'Discovery Set'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  notes: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface QuoteFormData {
  name: string;
  email: string;
  whatsapp: string;
  notes: string;
}
