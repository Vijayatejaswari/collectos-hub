import { useState } from "react";
import {
  Box,
  Card,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import ItemImage from "@/components/common/ItemImage";
import { COLLECTION_LABELS } from "@/data/constants";
import { useCollections } from "@/context/CollectionsContext";
import { useUI } from "@/context/UIContext";
import type { CollectionItem, CollectionType } from "@/types";
import { formatCurrency, formatDate } from "@/utils/format";

interface Props {
  item: CollectionItem;
}

export default function CollectionItemCard({ item }: Props) {
  const { removeItem, moveItem } = useCollections();
  const { notify } = useUI();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [moveAnchor, setMoveAnchor] = useState<HTMLElement | null>(null);

  const others = (Object.keys(COLLECTION_LABELS) as CollectionType[]).filter(
    (c) => c !== item.collection
  );

  const handleMove = (to: CollectionType) => {
    const result = moveItem(item.id, to);
    notify(
      result === "duplicate"
        ? `Already in ${COLLECTION_LABELS[to]}`
        : `Moved to ${COLLECTION_LABELS[to]}`,
      result === "duplicate" ? "info" : "success"
    );
    setMoveAnchor(null);
    setAnchor(null);
  };

  const handleRemove = () => {
    removeItem(item.id);
    notify("Removed from collection", "info");
    setAnchor(null);
  };

  return (
    <Card variant="outlined" sx={{ height: "100%", overflow: "hidden" }}>
      <Box sx={{ position: "relative" }}>
        <ItemImage src={item.image} alt={item.title} radius={0} ratio="4 / 3" />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.5), rgba(0,0,0,0) 55%)",
            pointerEvents: "none",
          }}
        />
        <IconButton
          size="small"
          onClick={(e) => setAnchor(e.currentTarget)}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "rgba(255,255,255,0.95)",
            boxShadow: 1,
            "&:hover": { bgcolor: "background.paper" },
          }}
          aria-label="Item actions"
        >
          <MoreVertIcon fontSize="small" />
        </IconButton>
        <Chip
          size="small"
          label={item.category}
          sx={{
            position: "absolute",
            left: 12,
            top: 12,
            bgcolor: "rgba(255,255,255,0.92)",
            color: "text.primary",
            fontWeight: 600,
            height: 22,
          }}
        />
        <Tooltip title="Estimated value (mock)">
          <Chip
            size="small"
            label={formatCurrency(item.estimatedValue)}
            sx={(t) => ({
              position: "absolute",
              left: 12,
              bottom: 12,
              color: "#fff",
              fontWeight: 700,
              background: t.gradient.brand,
              boxShadow: t.shadows2.glow,
            })}
          />
        </Tooltip>
      </Box>

      <Stack spacing={0.5} sx={{ p: 2 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            lineHeight: 1.25,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Added {formatDate(item.dateAdded)}
        </Typography>
      </Stack>

      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
      >
        <MenuItem onClick={(e) => setMoveAnchor(e.currentTarget)}>
          <SwapHorizIcon fontSize="small" style={{ marginRight: 8 }} />
          Move to…
        </MenuItem>
        <MenuItem onClick={handleRemove} sx={{ color: "error.main" }}>
          <DeleteOutlineIcon fontSize="small" style={{ marginRight: 8 }} />
          Remove
        </MenuItem>
      </Menu>

      <Menu
        anchorEl={moveAnchor}
        open={Boolean(moveAnchor)}
        onClose={() => setMoveAnchor(null)}
      >
        {others.map((o) => (
          <MenuItem key={o} onClick={() => handleMove(o)}>
            {COLLECTION_LABELS[o]}
          </MenuItem>
        ))}
      </Menu>
    </Card>
  );
}
