import { Card, CardContent, Skeleton, Stack } from "@mui/material";

export default function CardSkeleton() {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <Skeleton variant="rectangular" sx={{ aspectRatio: "1 / 1" }} />
      <CardContent>
        <Stack spacing={1}>
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="50%" />
        </Stack>
      </CardContent>
    </Card>
  );
}
