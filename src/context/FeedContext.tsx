import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type PropsWithChildren,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

/**
 * Community-feed side state: which posts the current viewer has liked or saved.
 * Kept separate from Collections so the UI can grow independently
 * (e.g. filtering the feed to only saved posts, or showing a "Liked by you"
 * indicator on the post detail page).
 */

interface FeedContextValue {
  likedIds: string[];
  savedIds: string[];
  isLiked: (id: string) => boolean;
  isSaved: (id: string) => boolean;
  toggleLike: (id: string) => boolean; // returns new "liked" state
  toggleSave: (id: string) => boolean; // returns new "saved" state
}

const FeedContext = createContext<FeedContextValue | undefined>(undefined);

export function FeedProvider({ children }: PropsWithChildren) {
  const [likedIds, setLiked] = useLocalStorage<string[]>("ch:feed:liked", []);
  const [savedIds, setSaved] = useLocalStorage<string[]>("ch:feed:saved", []);

  const isLiked = useCallback((id: string) => likedIds.includes(id), [likedIds]);
  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleLike = useCallback(
    (id: string) => {
      const next = !likedIds.includes(id);
      setLiked((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
      return next;
    },
    [likedIds, setLiked]
  );

  const toggleSave = useCallback(
    (id: string) => {
      const next = !savedIds.includes(id);
      setSaved((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
      return next;
    },
    [savedIds, setSaved]
  );

  const value = useMemo(
    () => ({ likedIds, savedIds, isLiked, isSaved, toggleLike, toggleSave }),
    [likedIds, savedIds, isLiked, isSaved, toggleLike, toggleSave]
  );

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeedState() {
  const ctx = useContext(FeedContext);
  if (!ctx) throw new Error("useFeedState must be used within FeedProvider");
  return ctx;
}
