'use client';

import { createContext, useContext, useState } from 'react';

export interface ShortlistItem {
  slug: string;
  name: string;
  subtitle: string;
}

interface TripShortlistContextValue {
  items: ShortlistItem[];
  toggleItem: (item: ShortlistItem) => void;
  hasItem: (slug: string) => boolean;
  clear: () => void;
}

const TripShortlistContext = createContext<TripShortlistContextValue | null>(null);

export function TripShortlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ShortlistItem[]>([]);

  function toggleItem(item: ShortlistItem) {
    setItems((prev) => {
      if (prev.some((i) => i.slug === item.slug)) {
        return prev.filter((i) => i.slug !== item.slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), item];
      }
      return [...prev, item];
    });
  }

  function hasItem(slug: string) {
    return items.some((i) => i.slug === slug);
  }

  function clear() {
    setItems([]);
  }

  return (
    <TripShortlistContext.Provider value={{ items, toggleItem, hasItem, clear }}>
      {children}
    </TripShortlistContext.Provider>
  );
}

export function useTripShortlist() {
  const ctx = useContext(TripShortlistContext);
  if (!ctx) {
    return {
      items: [],
      toggleItem: () => {},
      hasItem: () => false,
      clear: () => {},
    };
  }
  return ctx;
}
