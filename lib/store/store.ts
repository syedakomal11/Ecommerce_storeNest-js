
import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./favoritesSlice";
import filtersReducer from "./filtersSlice";
import productsReducer from "./productsSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
      products: productsReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [
            "filters/setDateFrom",
            "filters/setDateTo",
            "filters/setFilters",
          ],
          ignoredPaths: ["filters.dateFrom", "filters.dateTo"],
        },
      }),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
