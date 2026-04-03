import { useState } from 'react';
import type { Meal } from '../types';
import { mealService } from '../services/mealService';

export const useMeals = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchMeals = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await mealService.searchMeals(query);
      setMeals(data);
    } catch (err) {
      setError('Failed to search meals');
      console.error('Error searching meals:', err);
    } finally {
      setLoading(false);
    }
  };

  const searchMealsByLetter = async (letter: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await mealService.searchMealsByLetter(letter);
      setMeals(data);
    } catch (err) {
      setError('Failed to load meals');
      console.error('Error loading meals:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterMeals = async (type: 'c' | 'a' | 'i', value: string) => {
    if (!value) {
      searchMealsByLetter('a');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await mealService.filterMeals(type, value);
      setMeals(data);
    } catch (err) {
      setError('Failed to filter meals');
      console.error('Error filtering meals:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRandomMeal = async () => {
    setLoading(true);
    setError(null);
    try {
      const meal = await mealService.getRandomMeal();
      return meal;
    } catch (err) {
      setError('Failed to get random meal');
      console.error('Error getting random meal:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getMealDetails = async (id: string) => {
    try {
      const meal = await mealService.getMealDetails(id);
      return meal;
    } catch (err) {
      console.error('Error getting meal details:', err);
      return null;
    }
  };

  return {
    meals,
    loading,
    error,
    searchMeals,
    searchMealsByLetter,
    filterMeals,
    getRandomMeal,
    getMealDetails,
  };
};