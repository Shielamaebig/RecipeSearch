import { createTheme } from '@mui/material/styles';

export const getTheme = (mode: 'light' | 'dark') => createTheme({
  palette: {
    mode,
    background: {
      default: mode === 'light' ? '#ffffff' : '#111111',
      paper: mode === 'light' ? '#ffffff' : '#1a1a1a',
    },
    primary: {
      main: mode === 'light' ? '#111111' : '#ffffff',
    },
    divider: mode === 'light' ? '#e0e0e0' : '#333333',
    text: {
      primary: mode === 'light' ? '#111111' : '#f5f5f5',
      secondary: mode === 'light' ? '#757575' : '#a0a0a0',
    }
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.05em',
    },
    h4: {
      fontWeight: 800,
      letterSpacing: '-0.04em',
    },
    h5: {
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h6: {
      fontSize: '1.25rem',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
    },
    body2: {
      fontSize: '0.875rem',
      color: mode === 'light' ? '#757575' : '#a0a0a0',
    }
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          boxShadow: 'none',
          borderRadius: 0,
          fontWeight: 700,
          '&:hover': {
            boxShadow: 'none',
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: mode === 'light' ? '1px solid #e0e0e0' : '1px solid #333333',
          boxShadow: 'none',
          borderRadius: 0,
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          backgroundImage: 'none',
          border: mode === 'light' ? '1px solid #e0e0e0' : '1px solid #333333',
          boxShadow: '0 24px 48px rgba(0,0,0,0.1)',
        }
      }
    }
  }
});