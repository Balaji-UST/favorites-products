export interface Product {
  id: number;
  title: string;
  thumbnail: string;
  category: string;
  price: number;
}

export interface ApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}