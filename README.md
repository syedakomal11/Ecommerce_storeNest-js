# ShopVault — Ecommerce Store

A modern product management dashboard built with **Next.js 16**, **React 19**, **TypeScript**, **shadcn/ui**, **Redux Toolkit**, and **Tailwind CSS v4**.

---

## Features

| Feature | Details |
|---------|---------|
| **Product Listing** | Responsive grid with pagination (10 per page) |
| **Search** | Debounced (300 ms) search across title, description, brand |
| **Category Filter** | Dropdown populated from the DummyJSON API |
| **Date Range Filter** | Interactive shadcn Calendar with indigo-themed range selection, hover preview card |
| **Favorites** | Heart icon toggle, persisted in `localStorage`, counter in header |
| **Theme Toggle** | Light / dark / system via `next-themes`, persisted preference |
| **Product Detail** | Server-rendered page with image gallery, full metadata, favorite toggle |
| **URL Filter Sync** | All filter state (search, category, date range, page) synced to URL query params — shareable & bookmark-friendly |
| **Error Handling** | Error boundary, inline error states with retry |
| **Loading States** | Skeleton loaders for grid and detail views |
| **Responsive** | Mobile → tablet → desktop breakpoints via Tailwind CSS |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework |
| React 19 | UI Library |
| TypeScript 5 | Type Safety |
| Tailwind CSS v4 | Styling |
| shadcn/ui (New York) | UI Components |
| Redux Toolkit + react-redux | State Management |
| createSelector (Reselect) | Memoized derived state |
| react-day-picker 9 | Calendar component |
| date-fns 4 | Date formatting |
| lucide-react | Icons |
| next-themes | Dark mode |

---

## Setup Instructions

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9+

### Installation

```bash
git clone <repository-url>
cd my-ecommerce-store
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
app/
├── layout.tsx                    # Root layout (providers, header, footer)
├── page.tsx                      # Home page (RSC → client ProductsPageContent)
├── loading.tsx                   # Home loading skeleton
├── not-found.tsx                 # 404 page
├── globals.css                   # Tailwind v4 + CSS variables + calendar overrides
└── products/[id]/
    ├── page.tsx                  # Product detail (Server Component)
    └── loading.tsx               # Detail skeleton

components/
├── layout/                       # Header, Footer
├── products/                     # ProductCard, ProductGrid, FiltersBar, Pagination, etc.
├── providers/                    # ThemeProvider, StoreProvider
├── ui/                           # shadcn/ui components + custom DateRangePicker
├── error-boundary.tsx            # Class-based error boundary
└── error-state.tsx               # Inline error display

lib/
├── api.ts                        # Centralized data-fetching (DummyJSON)
├── types.ts                      # TypeScript interfaces
├── utils.ts                      # cn(), date generation, formatting, price helpers
├── hooks/                        # useDebounce, useHydrateFavorites, useProducts
└── store/                        # Redux Toolkit store, 3 slices, memoized selectors
```

---

## How Date Filtering Works

The DummyJSON API doesn't provide date fields. Our approach:

1. **Deterministic date generation** — each product receives a stable `dateAdded` computed from a seeded pseudo-random function using `product.id` as the seed. This ensures the same product always gets the same date across page refreshes.

2. **All products fetched once** — on initial load, all ~194 products are fetched in a single request and cached in Redux for 5 minutes. This avoids redundant API calls when the user changes filters.

3. **Client-side filtering pipeline** — the memoized selector `selectFilteredProducts` applies search → category → date range filters in sequence, then paginates the result. Because it uses `createSelector`, it only recomputes when its inputs change.

4. **Date range picker** — built on shadcn's `Calendar` component (react-day-picker) inside a `Popover`. Selected dates use an indigo background (`#6366f1`). Hovering a date shows a floating preview card with the date in `"EEEE, MMMM d, yyyy"` format.

---

## Assumptions & Decisions

- **Redux Toolkit** was chosen for state management because it provides a robust, scalable solution with excellent TypeScript ergonomics and built-in memoized selectors.
- Products are fetched **all at once** (194 items) rather than page-by-page to support client-side date filtering. The API result is cached for 5 minutes.
- The `dateAdded` field is generated within the **last 6 months** from the current date.
- The calendar disables future dates since products can only be "added" in the past.
- The search is **debounced at 300 ms** to avoid excessive re-renders.
- Filter state is **bi-directionally synced with URL query params** (`useFilterSync` hook) — changing filters updates the URL, and opening a URL with params restores filters. `router.replace` is used so filter changes don't flood browser history.
- `resolvedTheme` from `next-themes` is used for the theme toggle icon so it correctly reflects the actual theme when `"system"` is selected.
- The `selectIsFavorite` selector uses a **per-product-id cache** (`Map`) to avoid creating a new selector instance on every render.
