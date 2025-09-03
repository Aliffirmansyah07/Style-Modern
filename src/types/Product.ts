export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'sandal' | 'sepatu';
  description: string;
  features: string[];
}