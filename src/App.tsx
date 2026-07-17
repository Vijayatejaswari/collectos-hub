import { CssBaseline, ThemeProvider } from "@mui/material";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import AppShell from "@/components/layout/AppShell";
import { UIProvider, useUI } from "@/context/UIContext";
import { CollectionsProvider } from "@/context/CollectionsContext";
import { FeedProvider } from "@/context/FeedContext";
import { FiltersProvider } from "@/context/FiltersContext";
import MarketplacePage from "@/pages/MarketplacePage";
import ListingDetailPage from "@/pages/ListingDetailPage";
import FeedPage from "@/pages/FeedPage";
import FeedPostDetailPage from "@/pages/FeedPostDetailPage";
import CollectionPage from "@/pages/CollectionPage";
import NotFoundPage from "@/pages/NotFoundPage";
import { darkTheme, lightTheme } from "@/theme/theme";

function ThemedApp() {
  const { mode } = useUI();
  const theme = mode === "light" ? lightTheme : darkTheme;
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<Navigate to="/marketplace" replace />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/marketplace/:id" element={<ListingDetailPage />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/feed/:id" element={<FeedPostDetailPage />} />
            <Route path="/collection" element={<Navigate to="/collection/owned" replace />} />
            <Route path="/collection/:tab" element={<CollectionPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <UIProvider>
      <FiltersProvider>
        <CollectionsProvider>
          <FeedProvider>
            <ThemedApp />
          </FeedProvider>
        </CollectionsProvider>
      </FiltersProvider>
    </UIProvider>
  );
}
