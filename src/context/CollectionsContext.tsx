import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type PropsWithChildren,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type {
  CollectionItem,
  CollectionType,
  Listing,
} from "@/types";

type AddResult = "added" | "duplicate";

interface CollectionsContextValue {
  items: CollectionItem[];
  itemsByCollection: (c: CollectionType) => CollectionItem[];
  isInCollection: (listingId: string, c: CollectionType) => boolean;
  addFromListing: (listing: Listing, collection: CollectionType) => AddResult;
  removeItem: (itemId: string) => void;
  moveItem: (itemId: string, to: CollectionType) => AddResult;
  clearAll: () => void;
}

const CollectionsContext = createContext<CollectionsContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "ch:collections";

function makeId() {
  return `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Rough mock for "estimated value" — real apps would look this up via an
 * API. We add +/- 15% jitter around the listing price to make the number feel
 * organic rather than a direct copy of the sale price.
 */
function estimateValue(price: number): number {
  const jitter = 0.85 + Math.random() * 0.3;
  return Math.round(price * jitter);
}

export function CollectionsProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useLocalStorage<CollectionItem[]>(STORAGE_KEY, []);

  const isInCollection = useCallback(
    (listingId: string, c: CollectionType) =>
      items.some((i) => i.listingId === listingId && i.collection === c),
    [items]
  );

  const addFromListing = useCallback(
    (listing: Listing, collection: CollectionType): AddResult => {
      let result: AddResult = "added";
      setItems((prev) => {
        if (
          prev.some(
            (i) => i.listingId === listing.id && i.collection === collection
          )
        ) {
          result = "duplicate";
          return prev;
        }
        const entry: CollectionItem = {
          id: makeId(),
          listingId: listing.id,
          title: listing.title,
          image: listing.image,
          category: listing.category,
          condition: listing.condition,
          price: listing.price,
          estimatedValue: estimateValue(listing.price),
          dateAdded: new Date().toISOString(),
          collection,
        };
        return [entry, ...prev];
      });
      return result;
    },
    [setItems]
  );

  const removeItem = useCallback(
    (itemId: string) => setItems((prev) => prev.filter((i) => i.id !== itemId)),
    [setItems]
  );

  const moveItem = useCallback(
    (itemId: string, to: CollectionType): AddResult => {
      let result: AddResult = "added";
      setItems((prev) => {
        const source = prev.find((i) => i.id === itemId);
        if (!source) return prev;
        if (source.collection === to) {
          result = "duplicate";
          return prev;
        }
        if (
          prev.some(
            (i) => i.listingId === source.listingId && i.collection === to
          )
        ) {
          // Already exists in destination — collapse by removing the source.
          result = "duplicate";
          return prev.filter((i) => i.id !== itemId);
        }
        return prev.map((i) =>
          i.id === itemId
            ? { ...i, collection: to, dateAdded: new Date().toISOString() }
            : i
        );
      });
      return result;
    },
    [setItems]
  );

  const clearAll = useCallback(() => setItems([]), [setItems]);

  const itemsByCollection = useCallback(
    (c: CollectionType) => items.filter((i) => i.collection === c),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemsByCollection,
      isInCollection,
      addFromListing,
      removeItem,
      moveItem,
      clearAll,
    }),
    [
      items,
      itemsByCollection,
      isInCollection,
      addFromListing,
      removeItem,
      moveItem,
      clearAll,
    ]
  );

  return (
    <CollectionsContext.Provider value={value}>
      {children}
    </CollectionsContext.Provider>
  );
}

export function useCollections() {
  const ctx = useContext(CollectionsContext);
  if (!ctx)
    throw new Error("useCollections must be used within CollectionsProvider");
  return ctx;
}
