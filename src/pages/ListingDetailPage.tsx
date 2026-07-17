import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Divider,
  Grid,
  Link as MuiLink,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BookmarkAddOutlinedIcon from "@mui/icons-material/BookmarkAddOutlined";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { api } from "@/api/client";
import type { Listing } from "@/types";
import ItemImage from "@/components/common/ItemImage";
import ErrorState from "@/components/common/ErrorState";
import EmptyState from "@/components/common/EmptyState";
import { useCollections } from "@/context/CollectionsContext";
import { useUI } from "@/context/UIContext";
import { formatCurrency, formatDate } from "@/utils/format";

export default function ListingDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null | undefined>(undefined); // undefined = loading
  const [error, setError] = useState<string | null>(null);
  const { addFromListing, isInCollection } = useCollections();
  const { notify } = useUI();

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setListing(undefined);
    api
      .getListingById(id)
      .then((l) => !cancelled && setListing(l ?? null))
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAdd = (target: "owned" | "wishlist" | "selling") => {
    if (!listing) return;
    const label =
      target === "owned"
        ? "Owned"
        : target === "wishlist"
          ? "Wishlist"
          : "Selling";
    const result = addFromListing(listing, target);
    notify(
      result === "duplicate" ? `Already in ${label}` : `Added to ${label}`,
      result === "duplicate" ? "info" : "success"
    );
  };

  if (error) {
    return (
      <ErrorState message={error} onRetry={() => navigate(0)} />
    );
  }

  if (listing === null) {
    return (
      <EmptyState
        title="Listing not found"
        description="This listing may have been removed or the link is invalid."
        actionLabel="Back to Marketplace"
        onAction={() => navigate("/marketplace")}
      />
    );
  }

  const isLoading = listing === undefined;

  return (
    <Box>
      <Breadcrumbs sx={{ mb: 2 }}>
        <MuiLink
          component="button"
          underline="hover"
          onClick={() => navigate("/marketplace")}
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          <ArrowBackIcon fontSize="small" /> Marketplace
        </MuiLink>
        <Typography color="text.primary">
          {isLoading ? "Loading…" : listing.title}
        </Typography>
      </Breadcrumbs>

      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid item xs={12} md={6}>
          {isLoading ? (
            <Skeleton
              variant="rectangular"
              sx={{ aspectRatio: "1 / 1", borderRadius: 2 }}
            />
          ) : (
            <ItemImage src={listing.image} alt={listing.title} />
          )}
        </Grid>
        <Grid item xs={12} md={6}>
          {isLoading ? (
            <Stack spacing={1.5}>
              <Skeleton width="40%" height={28} />
              <Skeleton width="80%" height={40} />
              <Skeleton width="30%" height={44} />
              <Skeleton height={80} />
              <Skeleton width="60%" />
            </Stack>
          ) : (
            <Stack spacing={2}>
              <Stack direction="row" spacing={1}>
                <Chip label={listing.category} color="primary" size="small" />
                <Chip
                  label={listing.condition}
                  variant="outlined"
                  size="small"
                />
              </Stack>
              <Typography variant="h4" component="h1">
                {listing.title}
              </Typography>
              <Typography
                variant="h3"
                sx={(t) => ({
                  fontWeight: 800,
                  background: t.gradient.brand,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                })}
              >
                {formatCurrency(listing.price)}
              </Typography>
              <Typography color="text.secondary">
                {listing.description}
              </Typography>

              <Divider />

              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <PersonOutlineIcon fontSize="small" color="action" />
                  <Typography variant="body2">
                    Seller: <b>{listing.sellerName}</b>
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <PlaceOutlinedIcon fontSize="small" color="action" />
                  <Typography variant="body2">{listing.location}</Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Listed on {formatDate(listing.createdAt)}
                </Typography>
              </Stack>

              <Divider />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={
                    isInCollection(listing.id, "owned") ? (
                      <CheckCircleIcon />
                    ) : (
                      <AddCircleOutlineIcon />
                    )
                  }
                  onClick={() => handleAdd("owned")}
                  disabled={isInCollection(listing.id, "owned")}
                  fullWidth
                >
                  {isInCollection(listing.id, "owned")
                    ? "In Collection"
                    : "Add to Collection"}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={
                    isInCollection(listing.id, "wishlist") ? (
                      <BookmarkAddedIcon />
                    ) : (
                      <BookmarkAddOutlinedIcon />
                    )
                  }
                  onClick={() => handleAdd("wishlist")}
                  disabled={isInCollection(listing.id, "wishlist")}
                  fullWidth
                >
                  {isInCollection(listing.id, "wishlist")
                    ? "In Wishlist"
                    : "Add to Wishlist"}
                </Button>
                <Button
                  variant="text"
                  size="large"
                  startIcon={<SellOutlinedIcon />}
                  onClick={() => handleAdd("selling")}
                  disabled={isInCollection(listing.id, "selling")}
                  fullWidth
                >
                  {isInCollection(listing.id, "selling")
                    ? "Listed"
                    : "List for Sale"}
                </Button>
              </Stack>
            </Stack>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
