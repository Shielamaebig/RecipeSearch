import { useState, useEffect } from 'react';
import { mealService } from '../services/mealService';

export const useMealMetadata = () => {
  const [categories, setCategories] = useState<{strCategory: string}[]>([]);
  const [areas, setAreas] = useState<{strArea: string}[]>([]);
  const [ingredients, setIngredients] = useState<{idIngredient: string, strIngredient: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catData, areaData, ingData] = await Promise.all([
          mealService.getCategories(),
          mealService.getAreas(),
          mealService.getIngredients(),
        ]);
        setCategories(catData);
        setAreas(areaData);
        setIngredients(ingData);
      } catch (err) {
        setError('Failed to load metadata');
        console.error('Error fetching metadata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetadata();
  }, []);

  return {
    categories,
    areas,
    ingredients,
    loading,
    error,
  };
};