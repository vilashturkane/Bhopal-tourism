'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Itinerary } from '@/types';
import { curatedItineraries } from '@/data/itineraries';

interface UserAuth {
  isLoggedIn: boolean;
  name: string;
  email: string;
}

interface UserStateContextType {
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  savedItineraries: Itinerary[];
  saveItinerary: (itinerary: Itinerary) => void;
  removeItinerary: (id: string) => void;
  recentlyViewed: string[];
  addRecentlyViewed: (slug: string) => void;
  auth: UserAuth;
  login: (email: string, name: string) => void;
  logout: () => void;
}

const UserStateContext = createContext<UserStateContextType | undefined>(undefined);

export function UserStateProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(['upper-lake', 'sanchi-stupa']);
  const [savedItineraries, setSavedItineraries] = useState<Itinerary[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['van-vihar', 'bhimbetka-caves']);
  const [auth, setAuth] = useState<UserAuth>({
    isLoggedIn: false,
    name: 'Explorer',
    email: '',
  });

  useEffect(() => {
    try {
      const storedFavs = localStorage.getItem('bhopal_favorites');
      if (storedFavs) {
        setFavorites(JSON.parse(storedFavs));
      }

      const storedItins = localStorage.getItem('bhopal_itineraries');
      if (storedItins) {
        setSavedItineraries(JSON.parse(storedItins));
      } else {
        setSavedItineraries([curatedItineraries[0]]);
      }

      const storedRecent = localStorage.getItem('bhopal_recent');
      if (storedRecent) {
        setRecentlyViewed(JSON.parse(storedRecent));
      }

      const storedAuth = localStorage.getItem('bhopal_auth');
      if (storedAuth) {
        setAuth(JSON.parse(storedAuth));
      }
    } catch {
      // Ignore
    }
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      try {
        localStorage.setItem('bhopal_favorites', JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (slug: string) => {
      return favorites.includes(slug);
    },
    [favorites]
  );

  const saveItinerary = useCallback((itinerary: Itinerary) => {
    setSavedItineraries((prev) => {
      const exists = prev.some((i) => i.id === itinerary.id);
      const updated = exists
        ? prev.map((i) => (i.id === itinerary.id ? itinerary : i))
        : [itinerary, ...prev];
      try {
        localStorage.setItem('bhopal_itineraries', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  }, []);

  const removeItinerary = useCallback((id: string) => {
    setSavedItineraries((prev) => {
      const updated = prev.filter((i) => i.id !== id);
      try {
        localStorage.setItem('bhopal_itineraries', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  }, []);

  const addRecentlyViewed = useCallback((slug: string) => {
    if (!slug) return;
    setRecentlyViewed((prev) => {
      if (prev.length > 0 && prev[0] === slug) {
        return prev;
      }
      const filtered = prev.filter((s) => s !== slug);
      const updated = [slug, ...filtered].slice(0, 10);
      try {
        localStorage.setItem('bhopal_recent', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  }, []);

  const login = useCallback((email: string, name: string) => {
    const userAuth = { isLoggedIn: true, email, name: name || 'Traveler' };
    setAuth(userAuth);
    try {
      localStorage.setItem('bhopal_auth', JSON.stringify(userAuth));
    } catch {
      // Ignore
    }
  }, []);

  const logout = useCallback(() => {
    const userAuth = { isLoggedIn: false, name: 'Explorer', email: '' };
    setAuth(userAuth);
    try {
      localStorage.removeItem('bhopal_auth');
    } catch {
      // Ignore
    }
  }, []);

  const contextValue = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite,
      savedItineraries,
      saveItinerary,
      removeItinerary,
      recentlyViewed,
      addRecentlyViewed,
      auth,
      login,
      logout,
    }),
    [
      favorites,
      toggleFavorite,
      isFavorite,
      savedItineraries,
      saveItinerary,
      removeItinerary,
      recentlyViewed,
      addRecentlyViewed,
      auth,
      login,
      logout,
    ]
  );

  return (
    <UserStateContext.Provider value={contextValue}>
      {children}
    </UserStateContext.Provider>
  );
}

export function useUserState() {
  const context = useContext(UserStateContext);
  if (!context) {
    throw new Error('useUserState must be used within a UserStateProvider');
  }
  return context;
}
