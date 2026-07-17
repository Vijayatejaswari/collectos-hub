import {
  Box,
  Card,
  CardActionArea,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import BookmarkAddOutlinedIcon from "@mui/icons-material/BookmarkAddOutlined";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useNavigate } from "react-router-dom";
import ItemImage from "@/components/common/ItemImage";
import type { Listing } from "@/types";
import { useCollections } from "@/context/CollectionsContext";
import { useUI } from "@/context/UIContext";
import { formatCurrency } from "@/utils/format";

interface Props {
  listing: Listing;
  variant?: "grid" | "list";
}

export default function ListingCard({ listing, variant = "grid" }: Props) {
  const navigate = useNavigate();
  const { addFromListing, isInCollection } = useCollections();
  const { notify } = useUI();

  const inWishlist = isInCollection(listing.id, "wishlist");
  const inOwned = isInCollection(listing.id, "owned");
  const isList = variant === "list";

  const handleAddToCollection = (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = addFromListing(listing, "owned");
    notify(
      result === "duplicate"
        ? "Already in your Owned collection"
        : "Added to Owned",
      result === "duplicate" ? "info" : "success"
    );
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = addFromListing(listing, "wishlist");
    notify(
      result === "duplicate" ? "Already in your Wishlist" : "Added to Wishlist",
      result === "duplicate" ? "info" : "success"
    );
  };

  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: isList ? "row" : "column",
        overflow: "hidden",
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/marketplace/${listing.id}`)}
        sx={{
          display: "flex",
          flexDirection: isList ? "row" : "column",
          alignItems: "stretch",
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* Image with overlay + floating price pill */}
        <Box
          sx={{
            position: "relative",
            width: isList ? 180 : "100%",
            flexShrink: 0,
          }}
        >
          <ItemImage
            src={listing.image}
            alt={listing.title}
            ratio={isList ? "1 / 1" : "4 / 3"}
            radius={0}
          />
          {/* soft gradient overlay bottom → top */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0) 55%)",
              pointerEvents: "none",
            }}
          />
          <Chip
            label={formatCurrency(listing.price)}
            size="small"
            sx={(t) => ({
              position: "absolute",
              left: 12,
              bottom: 12,
              fontWeight: 700,
              color: "#fff",
              background: t.gradient.brand,
              boxShadow: t.shadows2.glow,
              border: 0,
            })}
          />
          <Chip
            label={listing.condition}
            size="small"
            sx={{
              position: "absolute",
              right: 12,
              top: 12,
              bgcolor: "rgba(255,255,255,0.92)",
              color: "text.primary",
              backdropFilter: "blur(6px)",
              fontWeight: 600,
              fontSize: 11,
              height: 22,
            }}
          />
        </Box>

        <Box sx={{ p: 2, flex: 1, minWidth: 0 }}>
          <Typography
            variant="caption"
            sx={{
              color: "primary.main",
              fontWeight: 700,
              letterSpacing: 0.6,
              textTransform: "uppercase",
            }}
          >
            {listing.category}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              mt: 0.25,
              fontWeight: 700,
              lineHeight: 1.25,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {listing.title}
          </Typography>
          <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            sx={{ mt: 1, color: "text.secondary" }}
          >
            <PlaceOutlinedIcon sx={{ fontSize: 14 }} />
            <Typography variant="caption" noWrap>
              {listing.sellerName} · {listing.location}
            </Typography>
          </Stack>
        </Box>
      </CardActionArea>

      <Stack
        direction="row"
        justifyContent="flex-end"
        spacing={0.5}
        sx={{
          px: 1,
          pb: 1,
          pt: isList ? 1 : 0,
          borderTop: isList ? 0 : 1,
          borderColor: "divider",
        }}
      >
        <Tooltip title={inOwned ? "In Owned collection" : "Add to Collection"}>
          <span>
            <IconButton
              onClick={handleAddToCollection}
              color={inOwned ? "primary" : "default"}
              aria-label="Add to Collection"
              size="small"
            >
              {inOwned ? <CheckCircleIcon /> : <AddCircleOutlineIcon />}
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title={inWishlist ? "In Wishlist" : "Add to Wishlist"}>
          <span>
            <IconButton
              onClick={handleAddToWishlist}
              color={inWishlist ? "secondary" : "default"}
              aria-label="Add to Wishlist"
              size="small"
            >
              {inWishlist ? <BookmarkAddedIcon /> : <BookmarkAddOutlinedIcon />}
            </IconButton>
          </span>
        </Tooltip>
      </Stack>
    </Card>
  );
}
