import type { Listing } from "@/types";

/**
 * Mock marketplace listings.
 * Images use Unsplash so no assets need to be bundled.
 * The fallback logic in <ItemImage> handles broken URLs gracefully.
 */
export const MOCK_LISTINGS: Listing[] = [
  {
    id: "l-001",
    title: "1943 Steel Wheat Penny",
    category: "Coins",
    condition: "Excellent",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1621460248083-6271cc4437a8?w=800&auto=format&fit=crop",
    sellerName: "Arjun Mehta",
    location: "Mumbai, IN",
    description:
      "A rare 1943 steel wheat penny in excellent condition. Minted during WWII when copper was needed for the war effort. A great addition to any coin collection.",
    createdAt: "2025-06-14T09:12:00.000Z",
  },
  {
    id: "l-002",
    title: "Amazing Spider-Man #300 (1988)",
    category: "Comics",
    condition: "Near Mint",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=800&auto=format&fit=crop",
    sellerName: "Ravi Kapoor",
    location: "Delhi, IN",
    description:
      "First full appearance of Venom. Bagged and boarded, kept in a climate controlled room since purchase.",
    createdAt: "2025-07-02T14:32:00.000Z",
  },
  {
    id: "l-003",
    title: "Charizard Holo — Base Set",
    category: "Trading Cards",
    condition: "Mint",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=800&auto=format&fit=crop",
    sellerName: "Priya Shah",
    location: "Bengaluru, IN",
    description:
      "1999 Base Set Charizard, holographic. Sharp corners, well-centered, deep gloss. Fresh from a personal collection.",
    createdAt: "2025-07-10T10:00:00.000Z",
  },
  {
    id: "l-004",
    title: "Pink Floyd — Dark Side of the Moon (1973 Press)",
    category: "Vinyl Records",
    condition: "Good",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=800&auto=format&fit=crop",
    sellerName: "Kabir Sinha",
    location: "Kolkata, IN",
    description:
      "Original UK press. Sleeve shows light shelf wear, vinyl plays cleanly with only minor surface noise.",
    createdAt: "2025-05-20T18:45:00.000Z",
  },
  {
    id: "l-005",
    title: "Star Wars Kenner Boba Fett (1979)",
    category: "Toys",
    condition: "Good",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=800&auto=format&fit=crop",
    sellerName: "Neha Verma",
    location: "Pune, IN",
    description:
      "Original 1979 Kenner Boba Fett action figure. Loose, complete with jetpack antenna intact.",
    createdAt: "2025-06-28T08:22:00.000Z",
  },
  {
    id: "l-006",
    title: "Penny Black Stamp (1840)",
    category: "Stamps",
    condition: "Fair",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1607435671022-38faff30bb4d?w=800&auto=format&fit=crop",
    sellerName: "Ishaan Roy",
    location: "Chennai, IN",
    description:
      "World's first adhesive postage stamp. Used, with clear margins on three sides.",
    createdAt: "2025-04-11T11:04:00.000Z",
  },
  {
    id: "l-007",
    title: "Victorian Brass Compass",
    category: "Antiques",
    condition: "Good",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=800&auto=format&fit=crop",
    sellerName: "Meera Nair",
    location: "Kochi, IN",
    description:
      "Late 1800s brass compass with original leather case. Fully functional, patina intact.",
    createdAt: "2025-07-05T13:10:00.000Z",
  },
  {
    id: "l-008",
    title: "Signed Lithograph — Untitled 1974",
    category: "Art",
    condition: "Excellent",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&auto=format&fit=crop",
    sellerName: "Rohan Iyer",
    location: "Hyderabad, IN",
    description:
      "Numbered edition 24/100, artist signed. Framed under UV-protective glass.",
    createdAt: "2025-07-14T09:00:00.000Z",
  },
  {
    id: "l-009",
    title: "Silver Morgan Dollar 1889",
    category: "Coins",
    condition: "Near Mint",
    price: 78,
    image:
      "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=800&auto=format&fit=crop",
    sellerName: "Aditya Bose",
    location: "Ahmedabad, IN",
    description:
      "Beautiful 1889 Morgan Dollar with strong strike and clean fields.",
    createdAt: "2025-06-01T15:34:00.000Z",
  },
  {
    id: "l-010",
    title: "Vintage Rolleiflex Camera",
    category: "Antiques",
    condition: "Excellent",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=800&auto=format&fit=crop",
    sellerName: "Sana Khan",
    location: "Jaipur, IN",
    description:
      "1960s Rolleiflex TLR, fully serviced. Includes original leather case.",
    createdAt: "2025-07-12T11:45:00.000Z",
  },
  {
    id: "l-011",
    title: "Michael Jordan Fleer Rookie #57",
    category: "Trading Cards",
    condition: "Near Mint",
    price: 2200,
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&auto=format&fit=crop",
    sellerName: "Vikram Rao",
    location: "Bengaluru, IN",
    description:
      "1986-87 Fleer Michael Jordan rookie card. Ungraded but pack-fresh appearance.",
    createdAt: "2025-06-22T19:00:00.000Z",
  },
  {
    id: "l-012",
    title: "Batman #1 Facsimile Edition",
    category: "Comics",
    condition: "Mint",
    price: 30,
    image:
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&auto=format&fit=crop",
    sellerName: "Divya Menon",
    location: "Mumbai, IN",
    description:
      "Modern facsimile of the 1940 Batman #1. Never read, direct from bag.",
    createdAt: "2025-07-15T07:15:00.000Z",
  },
];
