import React from 'react';
import { Box, Button } from '@mui/material';

interface RandomMealButtonProps {
  onClick: () => void;
  loading: boolean;
}

export const RandomMealButton: React.FC<RandomMealButtonProps> = ({ onClick, loading }) => {
  return (
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Button
        variant="outlined"
        onClick={onClick}
        disabled={loading}
        sx={{
          px: 4,
          py: 1.5,
          fontSize: '1rem',
          fontWeight: 700,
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