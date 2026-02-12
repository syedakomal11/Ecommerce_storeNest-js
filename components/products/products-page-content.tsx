
"use client";

import { useProducts, useHydrateFavorites, useFilterSync } from "@/lib/hooks";
import { Suspense } from "react";
import { FiltersBar } from "./filters-bar";
import { ProductGrid } from "./product-grid";
import { ProductGridSkeleton } from "./product-card-skeleton";
import { Pagination } from "./pagination";
import { ErrorState } from "@/components/error-state";
import { ErrorBoundary } from "@/components/error-boundary";
import { useAppDispatch, loadAllProducts } from "@/lib/store";
import { Skeleton } from "@/components/ui/skeleton";
import { Package } from "lucide-react";

/** Inner content – must be inside <Suspense> because useSearchParams requires it. */
function ProductsInner() {
  const dispatch = useAppDispatch();
  useHydrateFavorites();
  useFilterSync(); // bi-directional URL ↔ Redux sync

  const {
    products,
    totalProducts,
    totalPages,
    currentPage,
    loading,
    error,
    allProductsCount,
  } = useProducts();

  return (
    <ErrorBoundary>
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Heading */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-indigo-500" />
            <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Browse our collection of {allProductsCount > 0 ? allProductsCount : "…"}{" "}
            products
          </p>
        </div>

        {/* Filters */}
        <FiltersBar />

        {/* Content states */}
        {loading ? (
          <ProductGridSkeleton count={10} />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => dispatch(loadAllProducts())}
          />
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {totalProducts} product{totalProducts !== 1 ? "s" : ""} found
            </p>

            <ProductGrid products={products} />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalProducts}
            />
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

/** Suspense fallback – shown while useSearchParams resolves. */
function ProductsFallback() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="space-y-1">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="flex flex-col lg:flex-row gap-3">
        <Skeleton className="h-9 flex-1 lg:max-w-sm" />
        <Skeleton className="h-9 w-[200px]" />
        <Skeleton className="h-9 w-64" />
      </div>
      <ProductGridSkeleton count={10} />
    </div>
  );
}

/** Public wrapper – provides the Suspense boundary that useSearchParams needs. */
export function ProductsPageContent() {
  return (
    <Suspense fallback={<ProductsFallback />}>
      <ProductsInner />
    </Suspense>
  );
}
