import { Box, Chip, Stack } from "@mui/material";
import { CATEGORIES } from "@/data/constants";
import type { Category } from "@/types";

interface Props {
  value: Category | "";
  onChange: (v: Category | "") => void;
}

/**
 * Horizontal scrolling pill row for quick category filtering.
 * Trendy pattern seen on TikTok, Airbnb, Shopify, etc.
 */
export default function CategoryPills({ value, onChange }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        overflowX: "auto",
        pb: 1,
        mb: 2,
        WebkitOverflowScrolling: "touch",
        scrollbarWidth: "thin",
        "&::-webkit-scrollbar": { height: 6 },
        "&::-webkit-scrollbar-thumb": {
          background: "rgba(148,163,184,.35)",
          borderRadius: 3,
        },
      }}
    >
      <Stack direction="row" spacing={1}>
        <Pill
          label="All"
          active={value === ""}
          onClick={() => onChange("")}
        />
        {CATEGORIES.map((c) => (
          <Pill
            key={c}
            label={c}
            active={value === c}
            onClick={() => onChange(c)}
          />
        ))}
      </Stack>
    </Box>
  );
}

function Pill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Chip
      label={label}
      onClick={onClick}
      clickable
      sx={(t) => ({
        px: 0.5,
        height: 34,
        fontWeight: 600,
        border: 1,
        borderColor: active ? "transparent" : "divider",
        color: active ? "#fff" : "text.primary",
        background: active ? t.gradient.brand : "background.paper",
        boxShadow: active ? t.shadows2.glow : "none",
        "&:hover": {
          background: active ? t.gradient.brand : "action.hover",
          filter: active ? "brightness(1.05)" : "none",
        },
      })}
    />
  );
}
