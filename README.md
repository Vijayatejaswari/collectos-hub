# Collector's Hub

A responsive React web application for collectors — browse a marketplace,
discover posts from the community, and manage your personal collection.

Built for the React Web Developer Internship assignment.

---

## Run in 2 steps

> Requires **Node.js 18+** and **npm 9+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm run dev
```

That's it — open the URL Vite prints (default **http://localhost:5173**).

### Available scripts

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload       |
| `npm run build`   | Type-check with `tsc` and produce a prod build  |
| `npm run preview` | Serve the production build locally              |

---

## Modules

### 1. Marketplace (`/marketplace`)

- Browse collectible listings in **grid** or **list** view
- **Search** by title (debounced)
- **Filter** by category and condition
- **Sort** by newest, oldest, price (asc/desc), or title
- Open **product details** at `/marketplace/:id`
- **Add to Collection** (Owned) and **Add to Wishlist** directly from a card
- **List for Sale** from the detail page (adds to the `Selling` collection)

### 2. Community Feed (`/feed`)

- Browse posts shared by community members
- **Search** by caption or user name
- **Filter** by category
- **Like** and **Save** posts (persisted in local storage)
- Toggle **Saved only** to filter to your saved posts
- Open **post details** at `/feed/:id`

### 3. My Collection (`/collection`)

Three default collections available as tabs:

- **Owned** (`/collection/owned`)
- **Wishlist** (`/collection/wishlist`)
- **Selling** (`/collection/selling`)

For each collection you can:

- **Search** items by title
- **Filter** by category
- **Sort** by date added, estimated value, or title
- **Remove** an item
- **Move** an item to another collection

Each item displays image, title, category, date added, and a **mock estimated value**.

---

## Assumptions

- **Authentication is not required** (per the brief). All state is per-device.
- **Estimated Value** for collection items is a mock: the listing price with ~±15% jitter. In a real app this would come from a valuations service.
- **Data is mocked** in `src/data/*` and served through a small async wrapper
  (`src/api/client.ts`) that simulates network latency. Because it's a real
  Promise-based layer, all loading, error, and empty states are exercised the
  same way they would be with a real REST API. To simulate errors, set
  `FAILURE_RATE` in `src/api/client.ts` to a value > 0 (e.g. `0.2`).
- **Currency** is displayed in USD for a broader audience; the seller names and
  locations are Indian to match my region. Change the locale/currency in
  `src/utils/format.ts` if you'd like.
- **Duplicate rule**: an item is considered duplicate within a collection when
  the same `listingId` already exists in that same collection. The same item
  *can* live in more than one collection (e.g. Owned + Selling), which is
  realistic (you might own two copies).
- **Filters persist across route changes** within a session (in-memory context)
  but reset on a hard refresh, which matches most marketplace UX.
- **Likes / saves / collections** persist across refreshes via `localStorage`.

---

## Libraries used

| Library              | Purpose                                      |
| -------------------- | -------------------------------------------- |
| `react`, `react-dom` | UI framework                                 |
| `typescript`         | Type safety                                  |
| `vite`               | Fast dev server and build tool               |
| `react-router-dom`   | Client-side routing (required by brief)      |
| `@mui/material`      | Component library (Material UI)              |
| `@mui/icons-material`| Icon set                                     |
| `@emotion/react`, `@emotion/styled` | MUI's styling engine          |
| `@fontsource/inter`  | Self-hosted Inter font                       |

Data fetching uses the built-in **Fetch API** pattern (via a mock async
`api.getListings()` etc.) — no Axios needed.

State management uses **React Context** with a small custom
`useLocalStorage` hook for persistence — no Redux/Zustand needed at this size.

---

## Architecture

```
src/
├── api/             # Mock API client (swap with real fetch calls later)
├── components/
│   ├── collection/  # Collection-specific components
│   ├── common/      # Reusable primitives (Card, Empty, Error, Filter bar…)
│   ├── feed/        # Feed-specific components
│   ├── layout/      # AppShell (top nav, theme toggle, toasts, drawer)
│   └── marketplace/ # Marketplace-specific components
├── context/         # UI, Collections, Feed, Filters contexts
├── data/            # Mock JSON + constants
├── hooks/           # useLocalStorage, useDebounce
├── pages/           # One file per route
├── theme/           # Light + dark MUI themes
├── types/           # Shared TypeScript types
└── utils/           # format helpers (currency, date, timeAgo)
```

Why this shape:

- **Feature-based folders** under `components/` keep related UI close.
- **API layer is isolated** — pages never import mock data directly.
- **Contexts are focused**: UI (theme + view mode + toasts), Filters
  (per-module search/filter/sort), Collections (persistent), Feed (likes +
  saves).
- **Types live in a single place** to avoid drift.

---

## Handling of edge cases (from the brief)

| Requirement                                        | Where it lives                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| Prevent duplicate adds to same collection          | `CollectionsContext.addFromListing` returns `"duplicate"` and UI toasts it     |
| Show feedback if item already exists               | Snackbar via `useUI.notify`                                                    |
| Meaningful empty states                            | `EmptyState` component — used for empty collections, empty feed, etc.          |
| Helpful "no results" messages                      | Separate empty state with a **Clear filters** action                           |
| Missing / broken images                            | `ItemImage` shows a skeleton, then a friendly fallback on load error           |
| Filters persist across pages                       | `FiltersContext` (in-memory, per module)                                       |
| Loading indicators                                 | Skeleton cards on lists; skeleton blocks on detail pages                       |
| Error state on load                                | `ErrorState` with a **Try again** button; toggleable via `FAILURE_RATE`        |
| User feedback for interactions                     | Snackbars for add / move / remove / like / save                                |
| Not-found route                                    | `NotFoundPage`                                                                 |
| Missing entity (bad `/marketplace/:id`)            | Detail page shows "Listing not found" empty state                              |

---

## Additional features implemented (bonus)

- ✅ **Dark mode** (with system-agnostic toggle, persisted)
- ✅ **Skeleton loaders** on lists and detail pages
- ✅ **Grid / List toggle** on the Marketplace
- ✅ **Lazy loading images** (native `loading="lazy"` + fade-in)
- ✅ **Local persistence** (collections, likes, saves, view mode, theme)
- ✅ **Debounced search** (~200 ms)
- ✅ **Optimistic UI** — likes and saves update instantly and roll back only if a future async layer rejects them
- ✅ **Broken-image handling** with graceful fallback
- ✅ **Move item between collections** with duplicate detection
- ✅ **Responsive layout** — mobile drawer nav, adaptive grid columns, no horizontal scroll
- ✅ **Keyboard-accessible controls** using MUI's built-in a11y

---

## Responsive breakpoints

Verified layouts at:

- **Mobile** (≤ 600 px): 1-column grid, hamburger drawer nav, stacked filters
- **Tablet** (600–900 px): 2-column grid, filters wrap
- **Desktop** (≥ 900 px): 3–4 column grid, inline nav

No horizontal scrolling at any width.

---

## Where a real backend would plug in

Only `src/api/client.ts` needs to change. Replace the mock `delay(...)` calls
with `fetch('/api/listings')` etc. Every page already handles loading, empty,
and error states, so the UI needs no changes.
