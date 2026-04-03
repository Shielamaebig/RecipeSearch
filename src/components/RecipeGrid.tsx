import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import type { Meal } from '../types';
import { RecipeCard } from './RecipeCard';

interface RecipeGridProps {
  meals: Meal[];
  favorites: Record<string, boolean>;
  onToggleFavorite: (mealId: string, event: React.MouseEvent) => void;
  onClick: (meal: Meal) => void;
}

export const RecipeGrid: React.FC<RecipeGridProps> = ({
  meals,
  favorites,
  onToggleFavorite,
  onClick,
}) => {
  if (meals.length === 0) {
    return (
      <Box sx={{ width: '100%', textAlign: 'center', mt: 10 }}>
        <Typography variant="h6" color="text.secondary">
          No recipes found. Try a different query.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Grid container spacing={4}>
        {meals.map((meal) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={meal.idMeal}>
            <RecipeCard
              meal={meal}
              isFavorite={!!favorites[meal.idMeal]}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onClick(meal)}
            />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ textAlign: 'center', mt: 6, mb: 4 }}>
        <Typography variant="body1" color="text.secondary">
          There are thousands more recipes available. Try searching for specific ingredients, categories, or cuisines!
        </Typography>
      </Box>
    </>
  );
};