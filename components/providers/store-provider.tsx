/* eslint-disable react-hooks/refs */
// ============================================================================
// StoreProvider – wraps react-redux <Provider> for client components.
// Uses a ref to ensure the store is created exactly once per render tree.
// ============================================================================
"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/lib/store";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
