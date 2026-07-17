import { useEffect, useMemo, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import HeroBanner from "@/components/common/HeroBanner";
import CategoryPills from "@/components/common/CategoryPills";
import FilterBar from "@/components/common/FilterBar";
import ListingCard from "@/components/marketplace/ListingCard";
import CardSkeleton from "@/components/common/CardSkeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import { api } from "@/api/client";
import { CONDITIONS } from "@/data/constants";
import { useFilters } from "@/context/FiltersContext";
import { useUI } from "@/context/UIContext";
import { useDebounce } from "@/hooks/useDebounce";
import type { Category, Listing, SortOption } from "@/types";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "title-asc", label: "Title A → Z" },
];

function applyFilters(
  listings: Listing[],
  filters: {
    search: string;
    category: string;
    condition: string;
    sort: SortOption;
  }
): Listing[] {
  const q = filters.search.trim().toLowerCase();
  let out = listings.filter((l) => {
    if (q && !l.title.toLowerCase().includes(q)) return false;
    if (filters.category && l.category !== filters.category) return false;
    if (filters.condition && l.condition !== filters.condition) return false;
    return true;
  });
  out = [...out].sort((a, b) => {
    switch (filters.sort) {
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "oldest":
        return a.createdAt.localeCompare(b.createdAt);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "title-asc":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
  return out;
}

export default function MarketplacePage() {
  const { marketplace, setMarketplace } = useFilters();
  const { view } = useUI();
  const [listings, setListings] = useState<Listing[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setListings(null);
    api
      .getListings()
      .then((data) => !cancelled && setListings(data))
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const debouncedSearch = useDebounce(marketplace.search, 200);

  const filtered = useMemo(
    () =>
      listings
        ? applyFilters(listings, { ...marketplace, search: debouncedSearch })
        : [],
    [listings, marketplace, debouncedSearch]
  );

  const isEmpty = listings && filtered.length === 0;
  const noResultsFromSearch =
    isEmpty &&
    (marketplace.search || marketplace.category || marketplace.condition);

  const cols = {
    xs: 12,
    sm: 6,
    md: view === "list" ? 12 : 4,
    lg: view === "list" ? 12 : 3,
  };

  return (
    <Box>
      <HeroBanner
        eyebrow="Marketplace"
        title="Discover collectibles from around the world."
        subtitle="Coins, comics, vinyl and more — curated from collectors like you."
        stats={
          listings
            ? [
                { label: "Listings", value: String(listings.length) },
                {
                  label: "Categories",
                  value: String(
                    new Set(listings.map((l) => l.category)).size
                  ),
                },
                {
                  label: "Sellers",
                  value: String(
                    new Set(listings.map((l) => l.sellerName)).size
                  ),
                },
              ]
            : undefined
        }
      />

      <CategoryPills
        value={marketplace.category as Category | ""}
        onChange={(v) => setMarketplace((f) => ({ ...f, category: v }))}
      />

      <FilterBar
        search={marketplace.search}
        onSearchChange={(v) =>
          setMarketplace((f) => ({ ...f, search: v }))
        }
        searchPlaceholder="Search listings by title…"
        showViewToggle
        selects={[
          {
            label: "Condition",
            value: marketplace.condition,
            onChange: (v) =>
              setMarketplace((f) => ({ ...f, condition: v as never })),
            options: CONDITIONS.map((c) => ({ value: c, label: c })),
          },
          {
            label: "Sort by",
            value: marketplace.sort,
            onChange: (v) =>
              setMarketplace((f) => ({ ...f, sort: v as SortOption })),
            options: SORT_OPTIONS,
            width: 180,
          },
        ]}
        right={
          listings ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mr: 1 }}
            >
              {filtered.length} of {listings.length}
            </Typography>
          ) : null
        }
      />

      {error && (
        <ErrorState message={error} onRetry={() => setTick((t) => t + 1)} />
      )}

      {!error && !listings && (
        <Grid container spacing={2}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid key={i} item {...cols}>
              <CardSkeleton />
            </Grid>
          ))}
        </Grid>
      )}

      {!error && listings && filtered.length > 0 && (
        <Grid container spacing={2}>
          {filtered.map((l) => (
            <Grid key={l.id} item {...cols}>
              <ListingCard listing={l} variant={view} />
            </Grid>
          ))}
        </Grid>
      )}

      {!error && isEmpty && !noResultsFromSearch && (
        <EmptyState
          title="No listings yet"
          description="Check back soon — new collectibles are added every day."
        />
      )}

      {!error && noResultsFromSearch && (
        <EmptyState
          icon={<SearchOffIcon />}
          title="No matches found"
          description="Try adjusting your search or clearing filters."
          actionLabel="Clear filters"
          onAction={() =>
            setMarketplace({
              search: "",
              category: "",
              condition: "",
              sort: "newest",
            })
          }
        />
      )}
    </Box>
  );
}
