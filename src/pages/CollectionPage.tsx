import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Grid,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
import HeroBanner from "@/components/common/HeroBanner";
import CategoryPills from "@/components/common/CategoryPills";
import FilterBar from "@/components/common/FilterBar";
import EmptyState from "@/components/common/EmptyState";
import CollectionItemCard from "@/components/collection/CollectionItemCard";
import StatsBanner from "@/components/collection/StatsBanner";
import { COLLECTION_LABELS } from "@/data/constants";
import { useCollections } from "@/context/CollectionsContext";
import { useFilters } from "@/context/FiltersContext";
import { useDebounce } from "@/hooks/useDebounce";
import type {
  Category,
  CollectionItem,
  CollectionType,
  SortOption,
} from "@/types";

const TABS: CollectionType[] = ["owned", "wishlist", "selling"];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Recently added" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Value: Low → High" },
  { value: "price-desc", label: "Value: High → Low" },
  { value: "title-asc", label: "Title A → Z" },
];

function applyFilters(
  items: CollectionItem[],
  filters: { search: string; category: string; sort: SortOption }
) {
  const q = filters.search.trim().toLowerCase();
  let out = items.filter((i) => {
    if (q && !i.title.toLowerCase().includes(q)) return false;
    if (filters.category && i.category !== filters.category) return false;
    return true;
  });
  out = [...out].sort((a, b) => {
    switch (filters.sort) {
      case "newest":
        return b.dateAdded.localeCompare(a.dateAdded);
      case "oldest":
        return a.dateAdded.localeCompare(b.dateAdded);
      case "price-asc":
        return a.estimatedValue - b.estimatedValue;
      case "price-desc":
        return b.estimatedValue - a.estimatedValue;
      case "title-asc":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
  return out;
}

export default function CollectionPage() {
  const { tab } = useParams<{ tab?: CollectionType }>();
  const navigate = useNavigate();
  const active: CollectionType =
    tab && (TABS as string[]).includes(tab) ? (tab as CollectionType) : "owned";

  const { items: allItems, itemsByCollection } = useCollections();
  const { collection, setCollection } = useFilters();
  const debouncedSearch = useDebounce(collection.search, 200);

  const items = itemsByCollection(active);
  const filtered = useMemo(
    () =>
      applyFilters(items, {
        search: debouncedSearch,
        category: collection.category,
        sort: collection.sort,
      }),
    [items, debouncedSearch, collection.category, collection.sort]
  );

  const isFilterActive = collection.search || collection.category;

  return (
    <Box>
      <HeroBanner
        eyebrow="My Collection"
        title="Your personal collectibles vault."
        subtitle="Track what you own, want and are selling — all in one place."
      />

      <StatsBanner items={allItems} />

      <Tabs
        value={active}
        onChange={(_, v) => navigate(`/collection/${v}`)}
        sx={{
          mb: 2,
          borderBottom: 1,
          borderColor: "divider",
          "& .MuiTabs-indicator": {
            height: 3,
            borderRadius: 3,
          },
        }}
      >
        {TABS.map((t) => (
          <Tab
            key={t}
            value={t}
            label={`${COLLECTION_LABELS[t]} (${itemsByCollection(t).length})`}
          />
        ))}
      </Tabs>

      <CategoryPills
        value={collection.category as Category | ""}
        onChange={(v) => setCollection((f) => ({ ...f, category: v }))}
      />

      <FilterBar
        search={collection.search}
        onSearchChange={(v) => setCollection((f) => ({ ...f, search: v }))}
        searchPlaceholder="Search items in your collection…"
        selects={[
          {
            label: "Sort by",
            value: collection.sort,
            onChange: (v) =>
              setCollection((f) => ({ ...f, sort: v as SortOption })),
            options: SORT_OPTIONS,
            width: 190,
          },
        ]}
        right={
          <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
            {filtered.length} of {items.length}
          </Typography>
        }
      />

      {items.length === 0 && (
        <EmptyState
          icon={<CollectionsBookmarkOutlinedIcon />}
          title={`Your ${COLLECTION_LABELS[active]} collection is empty`}
          description={
            active === "wishlist"
              ? "Browse the marketplace and tap the bookmark icon to add wishlist items."
              : active === "selling"
                ? "List an item for sale from any marketplace listing to see it here."
                : "Add items you own from the marketplace to start your collection."
          }
          actionLabel="Browse marketplace"
          onAction={() => navigate("/marketplace")}
        />
      )}

      {items.length > 0 && filtered.length === 0 && isFilterActive && (
        <EmptyState
          icon={<SearchOffIcon />}
          title="No matches in this collection"
          description="Try clearing the search or category filter."
          actionLabel="Clear filters"
          onAction={() =>
            setCollection({ search: "", category: "", sort: "newest" })
          }
        />
      )}

      {filtered.length > 0 && (
        <Grid container spacing={2}>
          {filtered.map((item) => (
            <Grid key={item.id} item xs={12} sm={6} md={4} lg={3}>
              <CollectionItemCard item={item} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
