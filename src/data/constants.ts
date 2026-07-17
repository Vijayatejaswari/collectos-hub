import type { Category, Condition, CollectionType } from "@/types";

export const CATEGORIES: Category[] = [
  "Coins",
  "Stamps",
  "Comics",
  "Trading Cards",
  "Vinyl Records",
  "Toys",
  "Antiques",
  "Art",
];

export const CONDITIONS: Condition[] = [
  "Mint",
  "Near Mint",
  "Excellent",
  "Good",
  "Fair",
];

export const COLLECTION_LABELS: Record<CollectionType, string> = {
  owned: "Owned",
  wishlist: "Wishlist",
  selling: "Selling",
};
