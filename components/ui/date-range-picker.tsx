// ============================================================================
// DateRangePicker – a polished date range filter built on top of the shadcn/ui
// Calendar + Popover. Features:
//   • Indigo-themed selected dates
//   • Hover preview card showing a human-readable date
//   • Clear/reset button
//   • Fully responsive and theme-aware (light/dark)
// ============================================================================
"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface DateRangePickerProps {
  dateFrom: Date | undefined;
  dateTo: Date | undefined;
  onDateFromChange: (date: Date | undefined) => void;
  onDateToChange: (date: Date | undefined) => void;
  onClear: () => void;
  className?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function DateRangePicker({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
  className,
}: DateRangePickerProps) {
  const [hoveredDate, setHoveredDate] = React.useState<Date | null>(null);

  const dateRange: DateRange | undefined =
    dateFrom || dateTo ? { from: dateFrom, to: dateTo } : undefined;

  const handleSelect = (range: DateRange | undefined) => {
    onDateFromChange(range?.from);
    onDateToChange(range?.to);
  };

  const hasSelection = dateFrom || dateTo;

  // Track hovered date for the preview tooltip
  const handleDayMouseEnter = (date: Date) => {
    setHoveredDate(date);
  };

  return (
    <div className={cn("relative", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal h-9",
              !hasSelection && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
            {dateFrom ? (
              dateTo ? (
                <span className="truncate">
                  {format(dateFrom, "MMM dd, yyyy")} –{" "}
                  {format(dateTo, "MMM dd, yyyy")}
                </span>
              ) : (
                <span className="truncate">
                  {format(dateFrom, "MMM dd, yyyy")}
                </span>
              )
            ) : (
              <span>Filter by date range</span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start" sideOffset={4}>
          <div className="relative">
            {/* Calendar with indigo overrides */}
            <Calendar
              mode="range"
              defaultMonth={dateFrom || new Date()}
              selected={dateRange}
              onSelect={handleSelect}
              numberOfMonths={2}
              disabled={{ after: new Date() }}
              onDayMouseEnter={handleDayMouseEnter}
              onDayMouseLeave={() => setHoveredDate(null)}
              classNames={{
                range_start: "rounded-l-md bg-indigo-500 text-white",
                range_end: "rounded-r-md bg-indigo-500 text-white",
                range_middle:
                  "bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-100",
                today:
                  "bg-accent text-accent-foreground rounded-md font-bold",
              }}
            />

            {/* Hovered date preview card */}
            {hoveredDate && (
              <div
                className="pointer-events-none absolute bottom-0 left-1/2 z-50 -translate-x-1/2 translate-y-[calc(100%+4px)] animate-in fade-in-0 zoom-in-95 duration-150"
              >
                <div className="rounded-lg border bg-popover px-3 py-1.5 text-sm shadow-lg">
                  <p className="font-medium text-popover-foreground whitespace-nowrap">
                    {format(hoveredDate, "EEEE, MMMM d, yyyy")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Clear button */}
          {hasSelection && (
            <div className="border-t p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground hover:text-foreground"
                onClick={onClear}
              >
                <X className="mr-2 h-4 w-4" />
                Clear date filter
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
