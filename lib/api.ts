import { Product, ProductsResponse, Category } from "./types";
import { generateDateAdded } from "./utils";

const BASE_URL = "https://dummyjson.com";

/** Attach a stable dateAdded to a single product. */
function enrichProduct(product: Product): Product {
  return { ...product, dateAdded: generateDateAdded(product.id) };
}

/** Enrich every product in a paginated response. */
function enrichResponse(response: ProductsResponse): ProductsResponse {
  return { ...response, products: response.products.map(enrichProduct) };
}
/** Fetch a page of products (used for server-side pagination). */
export async function fetchProducts(
  limit = 10,
  skip = 0
): Promise<ProductsResponse> {
  const res = await fetch(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
    { next: { revalidate: 300 } }
  );
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.statusText}`);
  return enrichResponse(await res.json());
}

/**
 * Fetch ALL products (~194) for client-side filtering.
 * Cached for 5 minutes via Next.js ISR.
 */
export async function fetchAllProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products?limit=194&skip=0`, {
    next: { revalidate: 300 },
  });
  if (!res.ok)
    throw new Error(`Failed to fetch all products: ${res.statusText}`);
  const data: ProductsResponse = await res.json();
  return data.products.map(enrichProduct);
}

/** Search products by query string. */
export async function searchProducts(query: string): Promise<ProductsResponse> {
  const res = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=194`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error(`Failed to search products: ${res.statusText}`);
  return enrichResponse(await res.json());
}

/** Fetch a single product by ID (used by the detail page RSC). */
export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok)
    throw new Error(`Failed to fetch product ${id}: ${res.statusText}`);
  return enrichProduct(await res.json());
}
export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok)
    throw new Error(`Failed to fetch categories: ${res.statusText}`);
  return res.json();
}

/** Fetch products filtered by category slug. */
export async function fetchProductsByCategory(
  category: string
): Promise<ProductsResponse> {
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=194`,
    { next: { revalidate: 300 } }
  );
  if (!res.ok)
    throw new Error(
      `Failed to fetch products for category ${category}: ${res.statusText}`
    );
  return enrichResponse(await res.json());
}
