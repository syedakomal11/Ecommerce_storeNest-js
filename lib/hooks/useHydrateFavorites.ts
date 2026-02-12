"use client";

import { useEffect } from "react";
import { useAppDispatch } from "../store";
import { hydrateFavorites } from "../store/favoritesSlice";

export function useHydrateFavorites() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(hydrateFavorites());
  }, [dispatch]);
}
