
"use client";

import { useEffect } from "react";
import {
  useAppDispatch,
  useAppSelector,
  loadAllProducts,
  loadCategories,
  selectFilteredProducts,
} from "../store";

export function useProducts() {
  const dispatch = useAppDispatch();
  const { loading, error, allProducts } = useAppSelector((s) => s.products);
  const filteredData = useAppSelector(selectFilteredProducts);

  useEffect(() => {
    dispatch(loadAllProducts());
    dispatch(loadCategories());
  }, [dispatch]);

  return {
    products: filteredData.products,
    totalProducts: filteredData.totalProducts,
    totalPages: filteredData.totalPages,
    currentPage: filteredData.currentPage,
    loading,
    error,
    allProductsCount: allProducts.length,
  };
}
