import React from 'react';
import { Card, CardMedia, CardContent, Typography, IconButton, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import type { Meal } from '../types';

const StyledCard = styled(Card)(({ theme }) => ({
  transition: 'transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  cursor: 'pointer',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.palette.mode === 'light' 
      ? '0 20px 40px rgba(0,0,0,0.08)' 
      : '0 20px 40px rgba(0,0,0,0.4)',
  },
}));

interface RecipeCardProps {
  meal: Meal;
  isFavorite: boolean;
  onToggleFavorite: (mealId: string, e: React.MouseEvent) => void;
  onClick: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ meal, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <StyledCard onClick={onClick}>
      <CardMedia
        component="img"
        sx={{
          height: 280,
          objectFit: 'cover',
          filter: 'grayscale(10%) contrast(110%)',
          transition: 'filter 0.4s ease',
          '&:hover': {
            filter: 'grayscale(0%) contrast(110%)',
          }
        }}
        image={meal.strMealThumb}
        alt={meal.strMeal}
      />
      <CardContent sx={{ flexGrow: 1, p: 3, '&:last-child': { pb: 4 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ pr: 2 }}>
            <Typography variant="h6" component="h2" sx={{ lineHeight: 1.1, mb: 1, fontWeight: 800 }}>
              {meal.strMeal}
            </Typography>
            <Typography variant="body2" component="div" sx={{ mt: 1 }}>
              <Box component="span" sx={{ color: 'text.secondary', fontWeight: 600, mr: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.75rem' }}>
                {meal.strCategory}
              </Box>
              <Box component="span" sx={{ fontStyle: 'italic', color: 'text.primary', opacity: 0.8, fontSize: '0.875rem' }}>
                {meal.strArea}
              </Box>
            </Typography>
          </Box>
        </Box>
        <IconButton 
          size="medium"
          onClick={(e) => onToggleFavorite(meal.idMeal, e)}
          sx={{ 
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: 'background.paper',
            backdropFilter: 'blur(4px)',
            color: isFavorite ? '#e53935' : 'text.primary',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'all 0.2s',
            '&:hover': { 
              color: isFavorite ? '#e53935' : 'primary.main',
              bgcolor: 'background.paper',
              transform: 'scale(1.1)',
            }
          }}
        >
          {isFavorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </CardContent>
    </StyledCard>
  );
};
