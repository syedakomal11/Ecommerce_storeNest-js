import { useState, useCallback, useEffect } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDebounce } from "@/lib/hooks";
import {
  useAppDispatch,
  useAppSelector,
  setSearch,
  setCategory,
  setDateFrom,
  setDateTo,
  clearDateFilter,
  clearAllFilters,
  selectHasActiveFilters,
} from "@/lib/store";

export function FiltersBar() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);
  const categories = useAppSelector((s) => s.products.categories);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 300);

  // Sync local input when Redux search changes externally (e.g. URL hydration)
  useEffect(() => {
    if (filters.search !== searchInput) {
      setSearchInput(filters.search);
    }
    // Only react to external Redux changes, not local typing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search]);

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const handleCategoryChange = useCallback(
    (value: string) => dispatch(setCategory(value === "all" ? "" : value)),
    [dispatch]
  );

  const handleDateFromChange = useCallback(
    (date: Date | undefined) => dispatch(setDateFrom(date?.toISOString())),
    [dispatch]
  );

  const handleDateToChange = useCallback(
    (date: Date | undefined) => dispatch(setDateTo(date?.toISOString())),
    [dispatch]
  );

  const handleClearDate = useCallback(
    () => dispatch(clearDateFilter()),
    [dispatch]
  );

  const handleClearAll = useCallback(() => {
    dispatch(clearAllFilters());
    setSearchInput("");
  }, [dispatch]);
  return (
    <div className="space-y-3">
      {/* Filter controls row */}
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-0 lg:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search products…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-9 h-9"
            aria-label="Search products"
          />
          {searchInput && (
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute right-1 top-1/2 -translate-y-1/2"
              onClick={() => setSearchInput("")}
              aria-label="Clear search"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Category select */}
        <Select
          value={filters.category || "all"}
          onValueChange={handleCategoryChange}
        >
          <SelectTrigger
            className="w-full lg:w-[200px] h-9"
            aria-label="Filter by category"
          >
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.slug} value={cat.slug}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date range picker */}
        <DateRangePicker
          dateFrom={filters.dateFrom ? new Date(filters.dateFrom) : undefined}
          dateTo={filters.dateTo ? new Date(filters.dateTo) : undefined}
          onDateFromChange={handleDateFromChange}
          onDateToChange={handleDateToChange}
          onClear={handleClearDate}
          className="w-full lg:w-auto"
        />

        {/* Clear all */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={handleClearAll}
            className="h-9 gap-2 shrink-0"
          >
            <X className="h-3.5 w-3.5" />
            Clear All
          </Button>
        )}
      </div>

      {/* Active filter badges */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 animate-in fade-in-0 slide-in-from-top-1 duration-200">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Active:</span>

          {filters.search && (
            <Badge variant="secondary" className="gap-1 text-xs">
              &quot;{filters.search}&quot;
              <button
                onClick={() => {
                  dispatch(setSearch(""));
                  setSearchInput("");
                }}
                aria-label="Remove search filter"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.category && (
            <Badge variant="secondary" className="gap-1 text-xs">
              {filters.category}
              <button
                onClick={() => dispatch(setCategory(""))}
                aria-label="Remove category filter"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {(filters.dateFrom || filters.dateTo) && (
            <Badge variant="secondary" className="gap-1 text-xs">
              Date range
              <button onClick={handleClearDate} aria-label="Remove date filter">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
