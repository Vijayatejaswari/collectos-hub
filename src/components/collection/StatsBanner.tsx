import { Box, Grid, Stack, Typography } from "@mui/material";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
import BookmarksOutlinedIcon from "@mui/icons-material/BookmarksOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import type { CollectionItem } from "@/types";
import { formatCurrency } from "@/utils/format";

interface Props {
  items: CollectionItem[];
}

interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

/**
 * A 4-tile bento-style stats banner shown at the top of the Collection page.
 * Trend: bold numbers, subtle gradients, iconography, generous whitespace.
 */
export default function StatsBanner({ items }: Props) {
  const totalItems = items.length;
  const owned = items.filter((i) => i.collection === "owned").length;
  const wishlist = items.filter((i) => i.collection === "wishlist").length;
  const selling = items.filter((i) => i.collection === "selling").length;
  const totalValue = items.reduce((sum, i) => sum + (i.estimatedValue || 0), 0);

  const stats: Stat[] = [
    {
      label: "Total items",
      value: String(totalItems),
      icon: <CollectionsBookmarkOutlinedIcon />,
    },
    {
      label: "Estimated value",
      value: totalValue > 0 ? formatCurrency(totalValue) : "—",
      icon: <PaidOutlinedIcon />,
    },
    {
      label: "Wishlist",
      value: String(wishlist),
      icon: <BookmarksOutlinedIcon />,
    },
    {
      label: "Selling",
      value: String(selling),
      icon: <SellOutlinedIcon />,
    },
  ];

  return (
    <Grid container spacing={{ xs: 1.5, md: 2 }} sx={{ mb: 2 }}>
      {stats.map((s, idx) => (
        <Grid key={s.label} item xs={6} md={3}>
          <Box
            sx={(t) => ({
              p: { xs: 1.75, md: 2.25 },
              borderRadius: 4,
              height: "100%",
              border: 1,
              borderColor: "divider",
              background:
                idx === 0 || idx === 1
                  ? t.gradient.brandSoft
                  : t.palette.background.paper,
              position: "relative",
              overflow: "hidden",
            })}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              color="text.secondary"
            >
              <Box
                sx={(t) => ({
                  width: 32,
                  height: 32,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                  background:
                    idx === 1 ? t.gradient.brand : t.gradient.brandSoft,
                  color: idx === 1 ? "#fff" : t.palette.primary.main,
                })}
              >
                {s.icon}
              </Box>
              <Typography
                variant="caption"
                sx={{ textTransform: "uppercase", letterSpacing: 1 }}
              >
                {s.label}
              </Typography>
            </Stack>
            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 800,
                fontSize: { xs: 22, md: 28 },
                lineHeight: 1.1,
              }}
            >
              {s.value}
            </Typography>
            {idx === 0 && totalItems > 0 && (
              <Typography variant="caption" color="text.secondary">
                {owned} owned
              </Typography>
            )}
          </Box>
        </Grid>
      ))}
    </Grid>
  );
}
