
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product, Category } from "../types";
import { fetchAllProducts, fetchCategories } from "../api";

interface ProductsState {
  allProducts: Product[];
  categories: Category[];
  loading: boolean;
  categoriesLoading: boolean;
  error: string | null;
  categoriesError: string | null;
  lastFetched: number | null;
}

const initialState: ProductsState = {
  allProducts: [],
  categories: [],
  loading: false,
  categoriesLoading: false,
  error: null,
  categoriesError: null,
  lastFetched: null,
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/** Load all products with client-side TTL caching. */
export const loadAllProducts = createAsyncThunk(
  "products/loadAll",
  async (_, { getState }) => {
    const state = getState() as { products: ProductsState };
    const { lastFetched, allProducts } = state.products;

    // Return cached data if still fresh
    if (lastFetched && Date.now() - lastFetched < CACHE_DURATION && allProducts.length > 0) {
      return allProducts;
    }
    return await fetchAllProducts();
  }
);

/** Load all categories (cached heavily server-side via revalidate). */
export const loadCategories = createAsyncThunk(
  "products/loadCategories",
  async (_, { getState }) => {
    const state = getState() as { products: ProductsState };
    if (state.products.categories.length > 0) {
      return state.products.categories;
    }
    return await fetchCategories();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // loadAllProducts
      .addCase(loadAllProducts.pending, (state) => {
        if (state.allProducts.length === 0) state.loading = true;
        state.error = null;
      })
      .addCase(
        loadAllProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.allProducts = action.payload;
          state.loading = false;
          state.lastFetched = Date.now();
        }
      )
      .addCase(loadAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch products";
      })
      // loadCategories
      .addCase(loadCategories.pending, (state) => {
        state.categoriesLoading = true;
        state.categoriesError = null;
      })
      .addCase(
        loadCategories.fulfilled,
        (state, action: PayloadAction<Category[]>) => {
          state.categories = action.payload;
          state.categoriesLoading = false;
        }
      )
      .addCase(loadCategories.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.categoriesError =
          action.error.message || "Failed to fetch categories";
      });
  },
});

export default productsSlice.reducer;
