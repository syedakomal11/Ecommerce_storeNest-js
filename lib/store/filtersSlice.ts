
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FilterState } from "../types";

const initialState: FilterState = {
  search: "",
  category: "",
  dateFrom: undefined,
  dateTo: undefined,
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
      state.page = 1;
    },
    setDateFrom: (state, action: PayloadAction<string | undefined>) => {
      state.dateFrom = action.payload;
      state.page = 1;
    },
    setDateTo: (state, action: PayloadAction<string | undefined>) => {
      state.dateTo = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    clearDateFilter: (state) => {
      state.dateFrom = undefined;
      state.dateTo = undefined;
      state.page = 1;
    },
    clearAllFilters: (state) => {
      state.search = "";
      state.category = "";
      state.dateFrom = undefined;
      state.dateTo = undefined;
      state.page = 1;
    },
  },
});

export const {
  setSearch,
  setCategory,
  setDateFrom,
  setDateTo,
  setPage,
  clearDateFilter,
  clearAllFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
