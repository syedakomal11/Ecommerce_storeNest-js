
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  /** Client-side generated field (seeded by product.id for consistency) */
  dateAdded: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}
export interface FilterState {
  search: string;
  category: string;
  dateFrom: string | undefined; 
  dateTo: string | undefined;
  page: number;
}
export interface FavoritesState {
  ids: number[];
  hydrated: boolean;
}
export type Theme = "light" | "dark" | "system";
