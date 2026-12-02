"use client";

import { useState, useEffect, useCallback } from "react";

export interface FavouriteItem {
  id: string;
  name: string;
  image: string;
  priceLabel: string;
}

const STORAGE_KEY = "baseline-favourites";
const CHANGE_EVENT = "baseline-favourites-changed";

function read(): FavouriteItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as FavouriteItem[]) : [];
  } catch {
    return [];
  }
}

function write(items: FavouriteItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
  // Notify every hook instance in this tab
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useFavourites() {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setFavourites(read());
    setMounted(true);

    const sync = () => setFavourites(read());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync); // cross-tab
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // ✅ Always read fresh from localStorage before adding (never overwrite)
  const addFavourite = useCallback((item: FavouriteItem) => {
    if (!item.id || !item.name) return;
    const current = read();
    if (current.some((f) => f.id === item.id)) return;
    const next = [...current, { ...item, image: item.image || "" }];
    write(next);
    setFavourites(next);
  }, []);

  // ✅ Always read fresh from localStorage before removing
  const removeFavourite = useCallback((id: string) => {
    const next = read().filter((f) => f.id !== id);
    write(next);
    setFavourites(next);
  }, []);

  const isFavourite = useCallback(
    (id: string) => favourites.some((f) => f.id === id),
    [favourites]
  );

  return {
    favourites,
    addFavourite,
    removeFavourite,
    isFavourite,
    count: favourites.length,
    mounted,
  };
}