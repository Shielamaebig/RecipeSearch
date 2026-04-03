import React from 'react';
import { AppBar, Toolbar, Typography, Switch, FormControlLabel } from '@mui/material';

interface HeaderProps {
  mode: 'light' | 'dark';
  onModeChange: () => void;
}

export const Header: React.FC<HeaderProps> = ({ mode, onModeChange }) => {
  return (
    <AppBar position="sticky" elevation={0} sx={{
      backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(17, 17, 17, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid',
      borderColor: 'divider'
    }}>
      <Toolbar sx={{ minHeight: '80px !important', px: { xs: 2, md: 6 } }}>
        <Typography variant="h5" component="div" sx={{
          flexGrow: 1,
          fontWeight: 800,
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          letterSpacing: '-0.05em'
        }}>
          RECIPES.
        </Typography>
        <FormControlLabel
          control={<Switch checked={mode === 'dark'} onChange={onModeChange} color="primary" />}
          label="Dark Mode"
          sx={{
            '& .MuiFormControlLabel-label': {
              fontWeight: 600,
              fontSize: '0.875rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }
          }}
        />
      </Toolbar>
    </AppBar>
  );
};