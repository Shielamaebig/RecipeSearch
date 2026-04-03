import React from 'react';
import { Box, MenuItem, Select, FormControl, InputLabel } from '@mui/material';

interface FilterBarProps {
  categories: {strCategory: string}[];
  areas: {strArea: string}[];
  ingredients: {idIngredient: string, strIngredient: string}[];
  onFilter: (type: 'c' | 'a' | 'i', value: string) => void;
}

const selectStyle = { 
  minWidth: 200, 
  '& .MuiOutlinedInput-root, & .MuiSelect-select': { 
    borderRadius: 0,
    fontWeight: 700,
    letterSpacing: '0.05em'
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'text.primary',
    borderWidth: '2px',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'primary.main',
    borderWidth: '2px',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: 'primary.main',
    borderWidth: '3px',
  }
};

export const FilterBar: React.FC<FilterBarProps> = ({ categories, areas, ingredients, onFilter }) => {
  return (
    <Box sx={{ display: 'flex', gap: 2, maxWidth: 800, mx: 'auto', mb: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      <FormControl variant="outlined" sx={selectStyle}>
        <InputLabel sx={{ fontWeight: 700, letterSpacing: '0.05em', color: 'text.primary' }}>CATEGORY</InputLabel>
        <Select
          label="CATEGORY"
          defaultValue=""
          onChange={(e) => onFilter('c', e.target.value as string)}
        >
          <MenuItem value=""><em>NONE</em></MenuItem>
          {categories.map((c) => (
            <MenuItem key={c.strCategory} value={c.strCategory}>{c.strCategory}</MenuItem>
          ))}
        </Select>
      </FormControl>
      
      <FormControl variant="outlined" sx={selectStyle}>
        <InputLabel sx={{ fontWeight: 700, letterSpacing: '0.05em', color: 'text.primary' }}>AREA</InputLabel>
        <Select
          label="AREA"
          defaultValue=""
          onChange={(e) => onFilter('a', e.target.value as string)}
        >
          <MenuItem value=""><em>NONE</em></MenuItem>
          {areas.map((a) => (
            <MenuItem key={a.strArea} value={a.strArea}>{a.strArea}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl variant="outlined" sx={selectStyle}>
        <InputLabel sx={{ fontWeight: 700, letterSpacing: '0.05em', color: 'text.primary' }}>INGREDIENT</InputLabel>
        <Select
          label="INGREDIENT"
          defaultValue=""
          onChange={(e) => onFilter('i', e.target.value as string)}
        >
          <MenuItem value=""><em>NONE</em></MenuItem>
          {ingredients.slice(0, 100).map((i) => ( // limit to 100 to avoid huge UI lag
            <MenuItem key={i.idIngredient} value={i.strIngredient}>{i.strIngredient.replace(/_/g, ' ')}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
