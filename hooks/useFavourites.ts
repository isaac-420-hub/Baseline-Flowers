"use client";

import { useState, useEffect, useCallback } from "react";

export interface FavouriteItem {
  id: string;
  name: string;
  image: string;
  priceLabel: string;
}

export function useFavourites() {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("baseline-favourites");
      if (stored) {
        setFavourites(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load favourites:", error);
    }
    setMounted(true);
  }, []);

  // Save to localStorage whenever favourites change
  useEffect(() => {
    if (mounted) {
      try {
        localStorage.setItem("baseline-favourites", JSON.stringify(favourites));
      } catch (error) {
        console.error("Failed to save favourites:", error);
      }
    }
  }, [favourites, mounted]);

  const addFavourite = useCallback((item: FavouriteItem) => {
  if (!item.id || !item.name) return;          // guard
  setFavourites((prev) => {
    if (prev.some((f) => f.id === item.id)) return prev;
    return [...prev, { ...item, image: item.image || "" }];
  });
}, []);

  const removeFavourite = useCallback((id: string) => {
    setFavourites((prev) => prev.filter((f) => f.id !== id));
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