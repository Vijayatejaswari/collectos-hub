import {
  Box,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";
import type { ReactNode } from "react";
import { useUI } from "@/context/UIContext";

interface SelectOption {
  value: string;
  label: string;
}

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  searchPlaceholder?: string;
  selects?: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    options: SelectOption[];
    width?: number;
  }[];
  showViewToggle?: boolean;
  right?: ReactNode;
}

export default function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = "Search…",
  selects = [],
  showViewToggle = false,
  right,
}: Props) {
  const { view, setView } = useUI();

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={1.5}
      alignItems={{ xs: "stretch", md: "center" }}
      sx={{ mb: 2 }}
    >
      <TextField
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        size="small"
        fullWidth
        sx={{ flex: 1, minWidth: 220 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
          endAdornment: search ? (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
      />

      <Stack
        direction="row"
        spacing={1.5}
        sx={{ flexWrap: "wrap", rowGap: 1.5 }}
      >
        {selects.map((sel) => (
          <TextField
            key={sel.label}
            select
            size="small"
            label={sel.label}
            value={sel.value}
            onChange={(e) => sel.onChange(e.target.value)}
            sx={{ minWidth: sel.width ?? 160 }}
          >
            <MenuItem value="">All</MenuItem>
            {sel.options.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        ))}
      </Stack>

      <Box sx={{ flexGrow: 1 }} />

      {right}

      {showViewToggle && (
        <ToggleButtonGroup
          value={view}
          exclusive
          size="small"
          onChange={(_, v) => v && setView(v)}
        >
          <Tooltip title="Grid view">
            <ToggleButton value="grid" aria-label="Grid view">
              <ViewModuleIcon fontSize="small" />
            </ToggleButton>
          </Tooltip>
          <Tooltip title="List view">
            <ToggleButton value="list" aria-label="List view">
              <ViewListIcon fontSize="small" />
            </ToggleButton>
          </Tooltip>
        </ToggleButtonGroup>
      )}
    </Stack>
  );
}
