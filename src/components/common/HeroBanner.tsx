import { Box, Chip, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  stats?: { label: string; value: string }[];
}

/**
 * A modern, "aurora"-style hero banner with a mesh gradient background.
 * Designed to be short (fits above-the-fold) and reusable across pages.
 */
export default function HeroBanner({
  eyebrow,
  title,
  subtitle,
  right,
  stats,
}: Props) {
  return (
    <Box
      sx={(t) => ({
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        p: { xs: 3, md: 5 },
        mb: { xs: 2.5, md: 3.5 },
        color: "text.primary",
        background: t.gradient.hero,
        border: 1,
        borderColor: "divider",
        boxShadow: t.shadows2.soft,
      })}
    >
      {/* decorative floating blobs */}
      <Box
        aria-hidden
        sx={(t) => ({
          position: "absolute",
          width: 180,
          height: 180,
          borderRadius: "50%",
          top: -60,
          right: -40,
          background: t.gradient.brand,
          filter: "blur(60px)",
          opacity: 0.35,
        })}
      />
      <Box
        aria-hidden
        sx={(t) => ({
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          bottom: -80,
          left: -60,
          background: t.gradient.accent,
          filter: "blur(70px)",
          opacity: 0.28,
        })}
      />

      <Stack
        direction={{ xs: "column", md: "row" }}
        alignItems={{ xs: "flex-start", md: "center" }}
        justifyContent="space-between"
        gap={2}
        sx={{ position: "relative" }}
      >
        <Box sx={{ maxWidth: 720 }}>
          {eyebrow && (
            <Chip
              size="small"
              label={eyebrow}
              sx={(t) => ({
                mb: 1.5,
                bgcolor: "background.paper",
                color: "primary.main",
                fontWeight: 700,
                border: 1,
                borderColor: "divider",
                boxShadow: t.shadows2.soft,
              })}
            />
          )}
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              letterSpacing: -1,
              fontSize: { xs: 32, sm: 40, md: 48 },
              lineHeight: 1.1,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mt: 1.5, maxWidth: 560 }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
        {right}
      </Stack>

      {stats && stats.length > 0 && (
        <Stack
          direction="row"
          spacing={{ xs: 2, md: 4 }}
          sx={{
            mt: 3,
            position: "relative",
            flexWrap: "wrap",
            rowGap: 1.5,
          }}
        >
          {stats.map((s) => (
            <Box key={s.label}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ textTransform: "uppercase", letterSpacing: 1.2 }}
              >
                {s.label}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                {s.value}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
}
