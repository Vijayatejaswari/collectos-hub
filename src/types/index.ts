export type Category =
  | "Coins"
  | "Stamps"
  | "Comics"
  | "Trading Cards"
  | "Vinyl Records"
  | "Toys"
  | "Antiques"
  | "Art";

export type Condition = "Mint" | "Near Mint" | "Excellent" | "Good" | "Fair";

export type CollectionType = "owned" | "wishlist" | "selling";

export interface Listing {
  id: string;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  image: string;
  sellerName: string;
  location: string;
  description: string;
  createdAt: string; // ISO
}

export interface FeedPost {
  id: string;
  user: {
    name: string;
    avatar: string;
    handle: string;
  };
  image: string;
  caption: string;
  category: Category;
  likes: number;
  comments: number;
  createdAt: string; // ISO
}

export interface CollectionItem {
  id: string; // uuid for this entry
  listingId: string; // reference to original listing (if any)
  title: string;
  image: string;
  category: Category;
  condition?: Condition;
  price?: number;
  estimatedValue: number;
  dateAdded: string; // ISO
  collection: CollectionType;
  note?: string;
}

export type SortOption =
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "title-asc";
