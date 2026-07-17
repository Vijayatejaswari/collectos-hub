import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import type { Category, Condition, SortOption } from "@/types";

/**
 * Filters live in-memory (not in localStorage) so they persist across
 * navigation within a session but reset on refresh. That mirrors how most
 * marketplaces behave and matches the "maintain selected filters while
 * navigating between pages" requirement.
 */

export interface MarketplaceFilters {
  search: string;
  category: Category | "";
  condition: Condition | "";
  sort: SortOption;
}

export interface FeedFilters {
  search: string;
  category: Category | "";
  savedOnly: boolean;
}

export interface CollectionFilters {
  search: string;
  category: Category | "";
  sort: SortOption;
}

interface FiltersContextValue {
  marketplace: MarketplaceFilters;
  setMarketplace: React.Dispatch<React.SetStateAction<MarketplaceFilters>>;
  feed: FeedFilters;
  setFeed: React.Dispatch<React.SetStateAction<FeedFilters>>;
  collection: CollectionFilters;
  setCollection: React.Dispatch<React.SetStateAction<CollectionFilters>>;
}

const FiltersContext = createContext<FiltersContextValue | undefined>(undefined);

export function FiltersProvider({ children }: PropsWithChildren) {
  const [marketplace, setMarketplace] = useState<MarketplaceFilters>({
    search: "",
    category: "",
    condition: "",
    sort: "newest",
  });
  const [feed, setFeed] = useState<FeedFilters>({
    search: "",
    category: "",
    savedOnly: false,
  });
  const [collection, setCollection] = useState<CollectionFilters>({
    search: "",
    category: "",
    sort: "newest",
  });

  const value = useMemo(
    () => ({
      marketplace,
      setMarketplace,
      feed,
      setFeed,
      collection,
      setCollection,
    }),
    [marketplace, feed, collection]
  );

  return (
    <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error("useFilters must be used within FiltersProvider");
  return ctx;
}
