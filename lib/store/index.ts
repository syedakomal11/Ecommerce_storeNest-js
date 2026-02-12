// Store
export { makeStore } from "./store";
export type { AppStore, RootState, AppDispatch } from "./store";

// Hooks
export { useAppDispatch, useAppSelector, useAppStore } from "./hooks";

// Favorites
export { toggleFavorite, hydrateFavorites } from "./favoritesSlice";

// Filters
export {
  setSearch,
  setCategory,
  setDateFrom,
  setDateTo,
  setPage,
  clearDateFilter,
  clearAllFilters,
} from "./filtersSlice";

// Products thunks
export { loadAllProducts, loadCategories } from "./productsSlice";

// Selectors
export {
  selectFilteredProducts,
  selectIsFavorite,
  selectFavoritesCount,
  selectHasActiveFilters,
} from "./selectors";
