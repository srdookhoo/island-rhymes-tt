import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const ReadingHistoryContext = createContext(null);
const STORAGE_KEY = 'tt_reading_history';
const FAVORITES_KEY = 'tt_favorites';
const MAX_ENTRIES = 24;

export function ReadingHistoryProvider({ children }) {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      /* ignore */
    }
  }, [history]);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      /* ignore */
    }
  }, [favorites]);

  const logReading = useCallback((book) => {
    if (!book || !book.id) return;
    setHistory((prev) => {
      const without = prev.filter((e) => e.id !== book.id);
      const entry = {
        id: book.id,
        title: book.title,
        cover_image: book.cover_image,
        age_label: book.age_label,
        ebook_id: book.ebook_id,
        openedAt: Date.now(),
      };
      return [entry, ...without].slice(0, MAX_ENTRIES);
    });
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const toggleFavorite = useCallback((book) => {
    if (!book || !book.id) return;
    setFavorites((prev) =>
      prev.some((e) => e.id === book.id)
        ? prev.filter((e) => e.id !== book.id)
        : [
            {
              id: book.id,
              title: book.title,
              cover_image: book.cover_image,
              age_label: book.age_label,
              ebook_id: book.ebook_id,
            },
            ...prev,
          ]
    );
  }, []);

  const isFavorite = useCallback((id) => favorites.some((e) => e.id === id), [favorites]);

  const refresh = useCallback(() => {
    setHistory(() => {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      } catch {
        return [];
      }
    });
    setFavorites(() => {
      try {
        return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
      } catch {
        return [];
      }
    });
  }, []);

  const value = { history, logReading, clearHistory, refresh, favorites, toggleFavorite, isFavorite };

  return (
    <ReadingHistoryContext.Provider value={value}>
      {children}
    </ReadingHistoryContext.Provider>
  );
}

export function useReadingHistory() {
  const ctx = useContext(ReadingHistoryContext);
  if (!ctx) throw new Error('useReadingHistory must be used within a ReadingHistoryProvider');
  return ctx;
}