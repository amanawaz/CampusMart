"use client";

import { createContext, use, useEffect, useReducer, useRef } from "react";
import type { Listing } from "@/lib/mock-data";

type State = {
  items: Listing[];
};

type Action =
  | { type: "toggle"; listing: Listing }
  | { type: "clear" }
  | { type: "hydrate"; items: Listing[] };

function savedReducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggle": {
      const exists = state.items.some((item) => item.id === action.listing.id);
      return {
        items: exists
          ? state.items.filter((item) => item.id !== action.listing.id)
          : [...state.items, action.listing],
      };
    }
    case "clear":
      return { items: [] };
    case "hydrate":
      return { items: action.items };
  }
}

type SavedItemsContextValue = {
  items: Listing[];
  isSaved: (id: string) => boolean;
  toggle: (listing: Listing) => void;
  clear: () => void;
};

const SavedItemsContext = createContext<SavedItemsContextValue | null>(null);
const STORAGE_KEY = "campusmart:saved";

export function SavedItemsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(savedReducer, { items: [] });
  const skipFirstSave = useRef(true);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        dispatch({ type: "hydrate", items: JSON.parse(raw) as Listing[] });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const value: SavedItemsContextValue = {
    items: state.items,
    isSaved: (id) => state.items.some((item) => item.id === id),
    toggle: (listing) => dispatch({ type: "toggle", listing }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <SavedItemsContext value={value}>{children}</SavedItemsContext>;
}

export function useSavedItems() {
  const context = use(SavedItemsContext);

  if (!context) {
    throw new Error("useSavedItems must be used inside SavedItemsProvider");
  }

  return context;
}
