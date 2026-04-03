import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Grid, Container, CircularProgress, Box, AppBar, Toolbar, Typography,
  CssBaseline, ThemeProvider, createTheme, Switch, FormControlLabel, Button
} from '@mui/material';
import type { Meal, Favorites } from './types';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';

const getTheme = (mode: 'light' | 'dark') => createTheme({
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

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [categories, setCategories] = useState<{strCategory: string}[]>([]);
  const [areas, setAreas] = useState<{strArea: string}[]>([]);
  const [ingredients, setIngredients] = useState<{idIngredient: string, strIngredient: string}[]>([]);
  
  const [favorites, setFavorites] = useState<Favorites>(() => {
    const saved = localStorage.getItem('recipe_favorites');
    return saved ? JSON.parse(saved) : {};
  });
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catRes, areaRes, ingRes] = await Promise.all([
          axios.get('https://www.themealdb.com/api/json/v1/1/list.php?c=list'),
          axios.get('https://www.themealdb.com/api/json/v1/1/list.php?a=list'),
          axios.get('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
        ]);
        setCategories(catRes.data.meals || []);
        setAreas(areaRes.data.meals || []);
        setIngredients(ingRes.data.meals || []);
      } catch (e) {
        console.error("Error fetching metadata: ", e);
      }
    };
    fetchMetadata();
  }, []);

  const fetchMeals = async (query: string, byFirstLetter = false) => {
    if (!query) return;
    setLoading(true);
    try {
      const url = byFirstLetter
        ? `https://www.themealdb.com/api/json/v1/1/search.php?f=${query}`
        : `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
      const response = await axios.get(url);
      setMeals(response.data.meals || []);
    } catch (error) {
      console.error("Error fetching data: ", error);
      setMeals([]);
    }
    setLoading(false);
  };

  const fetchRandomMeal = async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://www.themealdb.com/api/json/v1/1/random.php');
      const meal = response.data.meals ? response.data.meals[0] : null;
      if (meal) {
        setSelectedMeal(meal);
        setModalOpen(true);
      }
    } catch (error) {
      console.error("Error fetching random meal: ", error);
    }
    setLoading(false);
  };

  const handleFilter = async (type: 'c' | 'a' | 'i', value: string) => {
    if (!value) {
      fetchMeals('a', true);
      return;
    }
    setLoading(true);
    try {
      const url = `https://www.themealdb.com/api/json/v1/1/filter.php?${type}=${value}`;
      const response = await axios.get(url);
      setMeals(response.data.meals || []);
    } catch (error) {
      console.error("Error filtering data: ", error);
      setMeals([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    localStorage.setItem('recipe_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMeals('a', true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMeals(searchQuery);
  };

  const toggleFavorite = (mealId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setFavorites(prev => {
      const newFav = { ...prev };
      if (newFav[mealId]) {
        delete newFav[mealId];
      } else {
        newFav[mealId] = true;
      }
      return newFav;
    });
  };

  const openModal = async (meal: Meal) => {
    // Endpoints like /filter.php do not return strInstructions. Needs lookup.
    if (!meal.strInstructions) {
      try {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
        if (res.data.meals && res.data.meals.length > 0) {
          setSelectedMeal(res.data.meals[0]);
        } else {
          setSelectedMeal(meal);
        }
      } catch (e) {
        console.error("Error fetching meal details", e);
        setSelectedMeal(meal);
      }
    } else {
      setSelectedMeal(meal);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" elevation={0} sx={{ backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(17, 17, 17, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ minHeight: '80px !important', px: { xs: 2, md: 6 } }}>
           <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 800, color: 'text.primary', display: 'flex', alignItems: 'center', letterSpacing: '-0.05em' }}>
             RECIPES.
           </Typography>
           <FormControlLabel
             control={<Switch checked={mode === 'dark'} onChange={() => setMode(mode === 'light' ? 'dark' : 'light')} color="primary" />}
             label="Dark Mode"
             sx={{ '& .MuiFormControlLabel-label': { fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' } }}
           />
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: '100vh', py: { xs: 8, md: 16 }, px: { xs: 2, md: 6 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          
          <Box sx={{ mb: 12, textAlign: 'center' }}>
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1 }}>
              Discover.<br />Create. Enjoy.
            </Typography>
          </Box>

          <SearchBar 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
            handleSearch={handleSearch} 
          />

          <FilterBar 
            categories={categories}
            areas={areas}
            ingredients={ingredients}
            onFilter={handleFilter}
          />

          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Button 
              variant="outlined" 
              onClick={fetchRandomMeal} 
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

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
              <CircularProgress color="primary" size={60} thickness={3} />
            </Box>
          ) : (
            <Box>
              <Grid container spacing={4}>
                {meals.length > 0 ? meals.map((meal) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={meal.idMeal}>
                    <RecipeCard 
                      meal={meal} 
                      isFavorite={!!favorites[meal.idMeal]} 
                      onToggleFavorite={toggleFavorite} 
                      onClick={() => openModal(meal)} 
                    />
                  </Grid>
                )) : (
                  <Box sx={{ width: '100%', textAlign: 'center', mt: 10 }}>
                     <Typography variant="h6" color="text.secondary">No recipes found. Try a different query.</Typography>
                  </Box>
                )}
              </Grid>
              {meals.length > 0 && (
                <Box sx={{ textAlign: 'center', mt: 6, mb: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    There are thousands more recipes available. Try searching for specific ingredients, categories, or cuisines!
                  </Typography>
                </Box>
              )}
            </Box>
          )}

          <RecipeModal 
            open={modalOpen} 
            onClose={closeModal} 
            meal={selectedMeal} 
          />
          
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
