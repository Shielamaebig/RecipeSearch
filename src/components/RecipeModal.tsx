import React from 'react';
import { Dialog, DialogContent, Typography, Box, IconButton, Grid } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { Meal } from '../types';

interface RecipeModalProps {
  open: boolean;
  onClose: () => void;
  meal: Meal | null;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ open, onClose, meal }) => {
  if (!meal) return null;

  const renderIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ing = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ing && ing.trim()) {
            ingredients.push(
               <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>{ing}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'right' }}>{measure}</Typography>
               </Box>
            );
        }
    }
    return ingredients;
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      scroll="paper"
    >
      <Box sx={{ position: 'relative' }}>
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal} 
          style={{ width: '100%', height: '400px', objectFit: 'cover', display: 'block' }} 
        />
        <IconButton 
          onClick={onClose}
          sx={{ 
            position: 'absolute', 
            top: 24, 
            right: 24, 
            bgcolor: 'background.paper', 
            color: 'text.primary', 
            borderRadius: 0,
            width: 48,
            height: 48,
            '&:hover': { bgcolor: 'primary.main', color: 'background.paper' } 
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0, bgcolor: 'background.paper' }}>
        <Box sx={{ p: { xs: 4, md: 6 }, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, letterSpacing: '-0.04em', lineHeight: 1 }}>
              {meal.strMeal}
            </Typography>
            <Typography variant="body1" component="div">
              <Box component="span" sx={{ color: 'text.secondary', fontWeight: 700, mr: 2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {meal.strCategory}
              </Box>
              <Box component="span" sx={{ fontStyle: 'italic', color: 'text.primary' }}>
                {meal.strArea}
              </Box>
            </Typography>
        </Box>

        <Grid container>
          <Grid item xs={12} md={4} sx={{ borderRight: { md: '1px solid' }, borderColor: { md: 'divider' } }}>
            <Box sx={{ p: { xs: 4, md: 6 } }}>
              <Typography variant="subtitle2" sx={{ mb: 4, textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 800, color: 'text.primary' }}>
                Ingredients
              </Typography>
              <Box>{renderIngredients()}</Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box sx={{ p: { xs: 4, md: 6 } }}>
              <Typography variant="subtitle2" sx={{ mb: 4, textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 800, color: 'text.primary' }}>
                Instructions
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8, color: 'text.primary', fontSize: '1.1rem' }}>
                {meal.strInstructions}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};
