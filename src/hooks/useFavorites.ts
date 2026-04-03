import { useState, useEffect } from 'react';
import type { Favorites } from '../types';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Favorites>(() => {
    const saved = localStorage.getItem('recipe_favorites');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('recipe_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (mealId: string) => {
    setFavorites(prev => {
      const newFav = { ...prev };
      if (newFav[mealId]) {
        delete newFav[mealId];
      } else {
        newFav[mealId] = true;
      }
      return newFav;
    });
  };

  const isFavorite = (mealId: string) => !!favorites[mealId];

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};