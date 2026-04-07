import React from 'react';
import { Box, TextField, Button } from '@mui/material';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearch: (e: React.FormEvent) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, setSearchQuery, handleSearch }) => {
  return (
    <Box component="form" onSubmit={handleSearch} sx={{ mb: 6, display: 'flex', gap: 2, maxWidth: 800, mx: 'auto' }}>
      <TextField
        variant="outlined"
        placeholder="Search recipes..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        fullWidth
        sx={{ 
          '& .MuiOutlinedInput-root': { 
            borderRadius: 0,
            fontSize: { xs: '1rem', md: '1.1rem' },
            padding: '2px',
            backgroundColor: 'transparent',
            '& fieldset': { 
              borderColor: 'text.primary', 
              borderWidth: '2px',
            },
            '&:hover fieldset': { 
              borderColor: 'primary.main',
              borderWidth: '2px',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
              borderWidth: '3px',
            }
          } 
        }}
      />
      <Button 
        type="submit" 
        variant="contained" 
        color="primary" 
        disableElevation
        sx={{ borderRadius: 0, px: 4, py: 1.5, fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em' }}
      >
        SEARCH
      </Button>
    </Box>
  );
};
