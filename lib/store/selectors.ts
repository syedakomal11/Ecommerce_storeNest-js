

import { createSelector } from "@reduxjs/toolkit";
import type { makeStore } from "@/lib/store/store";

// Derive RootState locally to avoid circular dependency issues
type AppStore = ReturnType<typeof makeStore>;
type RootState = ReturnType<AppStore["getState"]>;

const ITEMS_PER_PAGE = 10;
const selectAllProducts = (state: RootState) => state.products.allProducts;
const selectFilters = (state: RootState) => state.filters;
const selectFavoriteIds = (state: RootState) => state.favorites.ids;
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products, filters) => {
    let filtered = [...products];

    // 1. Search (title / description / brand)
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.brand && p.brand.toLowerCase().includes(q))
      );
    }

    // 2. Category
    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    // 3. Date range
    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      from.setHours(0, 0, 0, 0);
      filtered = filtered.filter((p) => new Date(p.dateAdded) >= from);
    }
    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      filtered = filtered.filter((p) => new Date(p.dateAdded) <= to);
    }

    // Sort newest first
    filtered.sort(
      (a, b) =>
        new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    );

    // Paginate
    const totalFiltered = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / ITEMS_PER_PAGE));
    const currentPage = Math.min(filters.page, totalPages);
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);

    return {
      products: paginated,
      totalProducts: totalFiltered,
      totalPages,
      currentPage,
      itemsPerPage: ITEMS_PER_PAGE,
    };
  }
);

// Memoised per product-id so the same selector instance is reused across
// re-renders, preventing unnecessary re-computation.
const favouriteSelectorCache = new Map<
  number,
  ReturnType<typeof createSelector>
>();

export const selectIsFavorite = (productId: number) => {
  if (!favouriteSelectorCache.has(productId)) {
    favouriteSelectorCache.set(
      productId,
      createSelector(selectFavoriteIds, (ids) => ids.includes(productId))
    );
  }
  return favouriteSelectorCache.get(productId)!;
};

export const selectFavoritesCount = createSelector(
  selectFavoriteIds,
  (ids) => ids.length
);
export const selectHasActiveFilters = createSelector(selectFilters, (f) => {
  return (
    f.search.trim() !== "" ||
    f.category !== "" ||
    f.dateFrom !== undefined ||
    f.dateTo !== undefined
  );
});
