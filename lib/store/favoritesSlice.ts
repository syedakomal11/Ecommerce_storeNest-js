
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FavoritesState } from "../types";

const STORAGE_KEY = "shopvault_favorites";

const initialState: FavoritesState = {
  ids: [],
  hydrated: false,
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    /** Toggle a product ID in/out of the favorites array. */
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const idx = state.ids.indexOf(id);
      if (idx >= 0) {
        state.ids.splice(idx, 1);
      } else {
        state.ids.push(id);
      }
      // Persist immediately
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ids));
      }
    },

    /** Read persisted favorites from localStorage (called once on mount). */
    hydrateFavorites: (state) => {
      if (typeof window !== "undefined" && !state.hydrated) {
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) state.ids = JSON.parse(stored);
        } catch {
          state.ids = [];
        }
        state.hydrated = true;
      }
    },
  },
});

export const { toggleFavorite, hydrateFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
