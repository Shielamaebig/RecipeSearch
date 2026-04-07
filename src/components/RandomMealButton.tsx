import React from 'react';
import { Box, Button } from '@mui/material';

interface RandomMealButtonProps {
  onClick: () => void;
  loading: boolean;
}

export const RandomMealButton: React.FC<RandomMealButtonProps> = ({ onClick, loading }) => {
  return (
    <Box sx={{ textAlign: 'center', mb: 2 }}>
      <Button
        variant="outlined"
        onClick={onClick}
        disabled={loading}
        sx={{
          px: 3,
          py: 1,
          fontSize: '0.85rem',
          fontWeight: 600,
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          }
        }}
      >
        Get Random Recipe
      </Button>
    </Box>
  );
};