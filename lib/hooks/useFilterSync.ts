// ============================================================================
// useFilterSync – Bi-directional sync between Redux filter state and URL
// query parameters. When the user changes a filter, the URL updates. When
// the user navigates via back/forward or shares a link, filters initialise
// from the URL.
// ============================================================================
"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  useAppDispatch,
  useAppSelector,
  setSearch,
  setCategory,
  setDateFrom,
  setDateTo,
  setPage,
} from "@/lib/store";

/**
 * Call once in the top-level page component.
 * Reads query params on mount → dispatches to Redux.
 * Watches Redux filters → pushes to URL (replaceState).
 */
export function useFilterSync() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = useAppSelector((s) => s.filters);

  // Track whether we've done the initial hydration from URL
  const hydrated = useRef(false);

  // ── 1. URL → Redux (on mount / back-forward navigation) ───────────────
  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const cat = searchParams.get("category") ?? "";
    const from = searchParams.get("dateFrom") ?? undefined;
    const to = searchParams.get("dateTo") ?? undefined;
    const page = Number(searchParams.get("page")) || 1;

    dispatch(setSearch(q));
    dispatch(setCategory(cat));
    dispatch(setDateFrom(from));
    dispatch(setDateTo(to));
    dispatch(setPage(page));

    hydrated.current = true;
    // Only run on initial mount + when searchParams change (back/forward)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // ── 2. Redux → URL (after hydration) ──────────────────────────────────
  useEffect(() => {
    if (!hydrated.current) return;

    const params = new URLSearchParams();

    if (filters.search) params.set("q", filters.search);
    if (filters.category) params.set("category", filters.category);
    if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
    if (filters.dateTo) params.set("dateTo", filters.dateTo);
    if (filters.page > 1) params.set("page", String(filters.page));

    const qs = params.toString();
    const target = qs ? `${pathname}?${qs}` : pathname;

    // Use replace so filter changes don't flood browser history
    router.replace(target, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.search,
    filters.category,
    filters.dateFrom,
    filters.dateTo,
    filters.page,
  ]);
}
