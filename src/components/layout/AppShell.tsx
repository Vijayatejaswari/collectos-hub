import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Alert,
  Box,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { useUI } from "@/context/UIContext";

const NAV = [
  { to: "/marketplace", label: "Marketplace", icon: <StorefrontOutlinedIcon /> },
  { to: "/feed", label: "Community", icon: <ForumOutlinedIcon /> },
  {
    to: "/collection",
    label: "My Collection",
    icon: <CollectionsBookmarkOutlinedIcon />,
  },
];

export default function AppShell() {
  const { mode, toggleMode, toasts, dismissToast } = useUI();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        color="inherit"
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          backdropFilter: "saturate(180%) blur(12px)",
          bgcolor: (t) =>
            t.palette.mode === "light"
              ? "rgba(255,255,255,0.72)"
              : "rgba(10,15,31,0.72)",
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <IconButton
            sx={{ display: { xs: "inline-flex", md: "none" } }}
            edge="start"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
          >
            <MenuIcon />
          </IconButton>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            onClick={() => navigate("/")}
            sx={{ cursor: "pointer", userSelect: "none" }}
          >
            <Box
              sx={(t) => ({
                width: 34,
                height: 34,
                borderRadius: 2,
                background: t.gradient.brand,
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontWeight: 800,
                boxShadow: t.shadows2.glow,
                fontSize: 14,
              })}
            >
              CH
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: -0.3,
                display: { xs: "none", sm: "block" },
              }}
            >
              Collector&apos;s Hub
            </Typography>
          </Stack>

          {/* Pill-style nav */}
          <Box
            sx={{
              ml: 3,
              display: { xs: "none", md: "flex" },
              gap: 0.5,
              p: 0.5,
              borderRadius: 999,
              bgcolor: (t) =>
                t.palette.mode === "light"
                  ? "rgba(15,23,42,0.04)"
                  : "rgba(255,255,255,0.05)",
            }}
          >
            {NAV.map((n) => {
              const active = isActive(n.to);
              return (
                <Box
                  key={n.to}
                  component={NavLink}
                  to={n.to}
                  sx={(t) => ({
                    px: 2,
                    py: 0.85,
                    borderRadius: 999,
                    textDecoration: "none",
                    color: active ? "#fff" : "text.primary",
                    background: active ? t.gradient.brand : "transparent",
                    boxShadow: active ? t.shadows2.glow : "none",
                    fontWeight: 700,
                    fontSize: 14,
                    transition: "background .2s ease, color .2s ease",
                    "&:hover": {
                      background: active
                        ? t.gradient.brand
                        : t.palette.mode === "light"
                          ? "rgba(15,23,42,0.06)"
                          : "rgba(255,255,255,0.08)",
                    },
                  })}
                >
                  {n.label}
                </Box>
              );
            })}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Tooltip title={mode === "light" ? "Switch to dark" : "Switch to light"}>
            <IconButton onClick={toggleMode} aria-label="Toggle theme">
              {mode === "light" ? (
                <DarkModeOutlinedIcon />
              ) : (
                <LightModeOutlinedIcon />
              )}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280, pt: 2 }}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            sx={{ px: 2, mb: 2 }}
          >
            <Box
              sx={(t) => ({
                width: 32,
                height: 32,
                borderRadius: 1.5,
                background: t.gradient.brand,
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontWeight: 800,
                fontSize: 13,
              })}
            >
              CH
            </Box>
            <Typography sx={{ fontWeight: 800 }}>
              Collector&apos;s Hub
            </Typography>
          </Stack>
          <List>
            {NAV.map((n) => (
              <ListItem key={n.to} disablePadding sx={{ px: 1 }}>
                <ListItemButton
                  selected={isActive(n.to)}
                  onClick={() => {
                    navigate(n.to);
                    setDrawerOpen(false);
                  }}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemIcon>{n.icon}</ListItemIcon>
                  <ListItemText
                    primary={n.label}
                    primaryTypographyProps={{ fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
        <Outlet />
      </Container>

      {toasts.map((t, i) => (
        <Snackbar
          key={t.id}
          open
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          sx={{ bottom: { xs: 16 + i * 60, md: 24 + i * 60 } }}
          onClose={() => dismissToast(t.id)}
        >
          <Alert
            severity={t.severity}
            variant="filled"
            onClose={() => dismissToast(t.id)}
            sx={{ minWidth: 260, borderRadius: 3 }}
          >
            {t.message}
          </Alert>
        </Snackbar>
      ))}
    </Box>
  );
}
