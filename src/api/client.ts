import type { FeedPost, Listing } from "@/types";
import { MOCK_LISTINGS } from "@/data/mockListings";
import { MOCK_FEED } from "@/data/mockFeed";

/**
 * A thin mock API layer.
 *
 * The document allows mock data or a JSON server. We simulate real network
 * behaviour (latency + rare errors) so that loading and error states in the
 * UI are meaningful. If a real backend is added later, only this module
 * needs to change.
 */

const LATENCY_MS = 450;
const FAILURE_RATE = 0; // set > 0 (e.g. 0.1) to test error states

function delay<T>(value: T, ms = LATENCY_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < FAILURE_RATE) {
        reject(new Error("Network error — please try again."));
      } else {
        resolve(value);
      }
    }, ms);
  });
}

export const api = {
  async getListings(): Promise<Listing[]> {
    return delay([...MOCK_LISTINGS]);
  },
  async getListingById(id: string): Promise<Listing | undefined> {
    return delay(MOCK_LISTINGS.find((l) => l.id === id));
  },
  async getFeed(): Promise<FeedPost[]> {
    return delay([...MOCK_FEED]);
  },
  async getFeedPost(id: string): Promise<FeedPost | undefined> {
    return delay(MOCK_FEED.find((p) => p.id === id));
  },
};
