import axios from 'axios';
import type { Meal } from '../types';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export const mealService = {
  // Search meals by name
  searchMeals: async (query: string): Promise<Meal[]> => {
    const response = await axios.get(`${API_BASE}/search.php?s=${query}`);
    return response.data.meals || [];
  },

  // Search meals by first letter
  searchMealsByLetter: async (letter: string): Promise<Meal[]> => {
    const response = await axios.get(`${API_BASE}/search.php?f=${letter}`);
    return response.data.meals || [];
  },

  // Filter meals by category, area, or ingredient
  filterMeals: async (type: 'c' | 'a' | 'i', value: string): Promise<Meal[]> => {
    const response = await axios.get(`${API_BASE}/filter.php?${type}=${value}`);
    return response.data.meals || [];
  },

  // Get random meal
  getRandomMeal: async (): Promise<Meal | null> => {
    const response = await axios.get(`${API_BASE}/random.php`);
    return response.data.meals ? response.data.meals[0] : null;
  },

  // Get meal details by ID
  getMealDetails: async (id: string): Promise<Meal | null> => {
    const response = await axios.get(`${API_BASE}/lookup.php?i=${id}`);
    return response.data.meals ? response.data.meals[0] : null;
  },

  // Get categories
  getCategories: async (): Promise<{strCategory: string}[]> => {
    const response = await axios.get(`${API_BASE}/list.php?c=list`);
    return response.data.meals || [];
  },

  // Get areas
  getAreas: async (): Promise<{strArea: string}[]> => {
    const response = await axios.get(`${API_BASE}/list.php?a=list`);
    return response.data.meals || [];
  },

  // Get ingredients
  getIngredients: async (): Promise<{idIngredient: string, strIngredient: string}[]> => {
    const response = await axios.get(`${API_BASE}/list.php?i=list`);
    return response.data.meals || [];
  },
};