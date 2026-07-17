import { useState } from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import ImageNotSupportedOutlinedIcon from "@mui/icons-material/ImageNotSupportedOutlined";

interface Props {
  src?: string;
  alt: string;
  ratio?: string; // CSS aspect-ratio
  radius?: number | string;
}

/**
 * Handles missing / broken images gracefully with a friendly fallback and
 * a skeleton while loading. Uses native lazy loading for performance.
 */
export default function ItemImage({
  src,
  alt,
  ratio = "1 / 1",
  radius = 12,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(!src);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio: ratio,
        borderRadius: radius,
        overflow: "hidden",
        bgcolor: (t) =>
          t.palette.mode === "light" ? "grey.100" : "background.default",
      }}
    >
      {!loaded && !errored && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ position: "absolute", inset: 0 }}
        />
      )}
      {errored ? (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "text.secondary",
            gap: 0.5,
          }}
        >
          <ImageNotSupportedOutlinedIcon fontSize="large" />
          <Typography variant="caption">Image unavailable</Typography>
        </Box>
      ) : (
        <Box
          component="img"
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            opacity: loaded ? 1 : 0,
            transition: "opacity .25s ease, transform .3s ease",
          }}
        />
      )}
    </Box>
  );
}
