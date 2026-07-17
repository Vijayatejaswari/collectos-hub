import { useEffect, useMemo, useState } from "react";
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
  Typography,
} from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import HeroBanner from "@/components/common/HeroBanner";
import CategoryPills from "@/components/common/CategoryPills";
import FilterBar from "@/components/common/FilterBar";
import FeedPostCard from "@/components/feed/FeedPostCard";
import CardSkeleton from "@/components/common/CardSkeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import { api } from "@/api/client";
import type { Category, FeedPost } from "@/types";
import { useFilters } from "@/context/FiltersContext";
import { useFeedState } from "@/context/FeedContext";
import { useDebounce } from "@/hooks/useDebounce";

export default function FeedPage() {
  const { feed, setFeed } = useFilters();
  const { savedIds } = useFeedState();
  const [posts, setPosts] = useState<FeedPost[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setPosts(null);
    api
      .getFeed()
      .then((d) => !cancelled && setPosts(d))
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const debouncedSearch = useDebounce(feed.search, 200);

  const filtered = useMemo(() => {
    if (!posts) return [];
    const q = debouncedSearch.trim().toLowerCase();
    return posts.filter((p) => {
      if (
        q &&
        !p.caption.toLowerCase().includes(q) &&
        !p.user.name.toLowerCase().includes(q)
      )
        return false;
      if (feed.category && p.category !== feed.category) return false;
      if (feed.savedOnly && !savedIds.includes(p.id)) return false;
      return true;
    });
  }, [posts, feed, debouncedSearch, savedIds]);

  const isFilterActive = feed.search || feed.category || feed.savedOnly;

  return (
    <Box>
      <HeroBanner
        eyebrow="Community"
        title="See what fellow collectors are finding."
        subtitle="Real posts, real finds — from the community's shelves and pinboards."
      />

      <CategoryPills
        value={feed.category as Category | ""}
        onChange={(v) => setFeed((f) => ({ ...f, category: v }))}
      />

      <FilterBar
        search={feed.search}
        onSearchChange={(v) => setFeed((f) => ({ ...f, search: v }))}
        searchPlaceholder="Search posts by caption or user…"
        right={
          <>
            <FormControlLabel
              sx={{ ml: 0.5, mr: 1 }}
              control={
                <Switch
                  size="small"
                  checked={feed.savedOnly}
                  onChange={(_, v) => setFeed((f) => ({ ...f, savedOnly: v }))}
                />
              }
              label="Saved only"
            />
            {posts && (
              <Typography variant="caption" color="text.secondary">
                {filtered.length} of {posts.length}
              </Typography>
            )}
          </>
        }
      />

      {error && (
        <ErrorState message={error} onRetry={() => setTick((t) => t + 1)} />
      )}

      {!error && !posts && (
        <Grid container spacing={2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid key={i} item xs={12} sm={6} md={4}>
              <CardSkeleton />
            </Grid>
          ))}
        </Grid>
      )}

      {!error && posts && filtered.length > 0 && (
        <Grid container spacing={2}>
          {filtered.map((p) => (
            <Grid key={p.id} item xs={12} sm={6} md={4}>
              <FeedPostCard post={p} />
            </Grid>
          ))}
        </Grid>
      )}

      {!error && posts && filtered.length === 0 && !isFilterActive && (
        <EmptyState
          title="The feed is quiet"
          description="Posts from the community will appear here."
        />
      )}

      {!error && posts && filtered.length === 0 && isFilterActive && (
        <EmptyState
          icon={<SearchOffIcon />}
          title="No posts match your filters"
          description="Try a different search term or clear the filters."
          actionLabel="Clear filters"
          onAction={() =>
            setFeed({ search: "", category: "", savedOnly: false })
          }
        />
      )}
    </Box>
  );
}
