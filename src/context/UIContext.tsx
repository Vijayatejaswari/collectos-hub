import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type Mode = "light" | "dark";
type ViewMode = "grid" | "list";
type Severity = "success" | "info" | "warning" | "error";

interface Toast {
  id: number;
  message: string;
  severity: Severity;
}

interface UIContextValue {
  mode: Mode;
  toggleMode: () => void;
  view: ViewMode;
  setView: (v: ViewMode) => void;
  toasts: Toast[];
  notify: (message: string, severity?: Severity) => void;
  dismissToast: (id: number) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useLocalStorage<Mode>("ch:mode", "light");
  const [view, setView] = useLocalStorage<ViewMode>("ch:view", "grid");
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toggleMode = useCallback(
    () => setMode((m) => (m === "light" ? "dark" : "light")),
    [setMode]
  );

  const notify = useCallback((message: string, severity: Severity = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, severity }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({ mode, toggleMode, view, setView, toasts, notify, dismissToast }),
    [mode, toggleMode, view, setView, toasts, notify, dismissToast]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
