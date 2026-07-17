import { Button, Stack, Typography } from "@mui/material";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";

interface Props {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "Something went wrong loading this data.",
  onRetry,
}: Props) {
  return (
    <Stack
      alignItems="center"
      spacing={1.5}
      sx={{ py: { xs: 6, md: 10 }, textAlign: "center" }}
    >
      <ErrorOutlineOutlinedIcon color="error" sx={{ fontSize: 40 }} />
      <Typography variant="h6">We hit a snag</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 380 }}>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          Try again
        </Button>
      )}
    </Stack>
  );
}
