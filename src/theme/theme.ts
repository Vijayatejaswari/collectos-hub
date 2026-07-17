import { alpha, createTheme, type ThemeOptions } from "@mui/material/styles";

/**
 * A modern, "trend-forward" theme:
 * - Vibrant violet primary + coral secondary (2026 palette)
 * - Larger border radius (soft, friendly geometry)
 * - Gradients exposed via `gradient.*` custom keys
 * - Softer, more diffuse shadows
 */

declare module "@mui/material/styles" {
  interface Theme {
    gradient: {
      brand: string;
      brandSoft: string;
      hero: string;
      accent: string;
    };
    shadows2: {
      soft: string;
      lift: string;
      glow: string;
    };
  }
  interface ThemeOptions {
    gradient?: Theme["gradient"];
    shadows2?: Theme["shadows2"];
  }
}

const shared: ThemeOptions = {
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, letterSpacing: -1.2 },
    h2: { fontWeight: 800, letterSpacing: -0.8 },
    h3: { fontWeight: 800, letterSpacing: -0.5 },
    h4: { fontWeight: 800, letterSpacing: -0.4 },
    h5: { fontWeight: 700, letterSpacing: -0.2 },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 18,
          paddingBlock: 8,
        },
        sizeLarge: { paddingInline: 24, paddingBlock: 12 },
        containedPrimary: ({ theme }) => ({
          background: theme.gradient.brand,
          color: "#fff",
          transition: "transform .18s ease, box-shadow .18s ease, filter .18s",
          "&:hover": {
            filter: "brightness(1.05)",
            transform: "translateY(-1px)",
            boxShadow: theme.shadows2.glow,
          },
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 999 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 20,
          transition:
            "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
          "&:hover": {
            transform: "translateY(-3px)",
            boxShadow: theme.shadows2.lift,
          },
        }),
      },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 999 },
      },
    },
    MuiToggleButton: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiTab: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 700, fontSize: 15 },
      },
    },
  },
};

export const lightTheme = createTheme({
  ...shared,
  palette: {
    mode: "light",
    primary: { main: "#6D28D9", light: "#8B5CF6", dark: "#5B21B6" },
    secondary: { main: "#FB7185", light: "#FDA4AF", dark: "#E11D48" },
    success: { main: "#10B981" },
    warning: { main: "#F59E0B" },
    error: { main: "#EF4444" },
    info: { main: "#0EA5E9" },
    background: { default: "#F8FAFF", paper: "#FFFFFF" },
    text: { primary: "#0F172A", secondary: "#64748B" },
    divider: "#E5E7EF",
  },
  gradient: {
    brand:
      "linear-gradient(135deg, #7C3AED 0%, #EC4899 50%, #FB7185 100%)",
    brandSoft:
      "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(236,72,153,0.10) 100%)",
    hero:
      "radial-gradient(1200px 600px at 10% 0%, rgba(124,58,237,0.28), transparent 60%), radial-gradient(1000px 500px at 100% 20%, rgba(236,72,153,0.22), transparent 60%), radial-gradient(800px 400px at 40% 100%, rgba(14,165,233,0.18), transparent 60%)",
    accent:
      "linear-gradient(135deg, #0EA5E9 0%, #6366F1 100%)",
  },
  shadows2: {
    soft: "0 2px 8px rgba(15,23,42,0.05)",
    lift: "0 12px 28px -12px rgba(15,23,42,0.18)",
    glow: "0 10px 24px -8px rgba(124,58,237,0.4)",
  },
});

export const darkTheme = createTheme({
  ...shared,
  palette: {
    mode: "dark",
    primary: { main: "#A78BFA", light: "#C4B5FD", dark: "#8B5CF6" },
    secondary: { main: "#FDA4AF", light: "#FECACA", dark: "#FB7185" },
    success: { main: "#34D399" },
    warning: { main: "#FBBF24" },
    error: { main: "#F87171" },
    info: { main: "#38BDF8" },
    background: { default: "#0A0F1F", paper: "#111834" },
    text: { primary: "#F8FAFC", secondary: "#94A3B8" },
    divider: "#1E293B",
  },
  gradient: {
    brand:
      "linear-gradient(135deg, #8B5CF6 0%, #EC4899 55%, #FB7185 100%)",
    brandSoft:
      "linear-gradient(135deg, rgba(139,92,246,0.16) 0%, rgba(236,72,153,0.14) 100%)",
    hero:
      "radial-gradient(1200px 600px at 10% 0%, rgba(139,92,246,0.40), transparent 60%), radial-gradient(1000px 500px at 100% 20%, rgba(236,72,153,0.30), transparent 60%), radial-gradient(800px 400px at 40% 100%, rgba(14,165,233,0.24), transparent 60%)",
    accent: "linear-gradient(135deg, #38BDF8 0%, #818CF8 100%)",
  },
  shadows2: {
    soft: `0 2px 8px ${alpha("#000", 0.35)}`,
    lift: `0 16px 34px -14px ${alpha("#000", 0.55)}`,
    glow: `0 10px 26px -8px ${alpha("#A78BFA", 0.55)}`,
  },
});
