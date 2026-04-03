import React, { useState, useEffect, useMemo } from 'react';
import {
  Container, CircularProgress, Box, Typography,
  CssBaseline, ThemeProvider
} from '@mui/material';
import type { Meal } from './types';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { RecipeGrid } from './components/RecipeGrid';
import { RecipeModal } from './components/RecipeModal';
import { Header } from './components/Header';
import { RandomMealButton } from './components/RandomMealButton';
import { getTheme } from './theme';
import { useMeals } from './hooks/useMeals';
import { useMealMetadata } from './hooks/useMealMetadata';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const theme = useMemo(() => getTheme(mode), [mode]);

  const { meals, loading, searchMeals, searchMealsByLetter, filterMeals, getRandomMeal, getMealDetails } = useMeals();
  const { categories, areas, ingredients } = useMealMetadata();
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    searchMealsByLetter('a');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchMeals(searchQuery);
    }
  };

  const handleFilter = (type: 'c' | 'a' | 'i', value: string) => {
    filterMeals(type, value);
  };

  const handleToggleFavorite = (mealId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    toggleFavorite(mealId);
  };

  const handleRandomMeal = async () => {
    const meal = await getRandomMeal();
    if (meal) {
      setSelectedMeal(meal);
      setModalOpen(true);
    }
  };

  const openModal = async (meal: Meal) => {
    if (!meal.strInstructions) {
      const fullMeal = await getMealDetails(meal.idMeal);
      setSelectedMeal(fullMeal || meal);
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
      <Header mode={mode} onModeChange={() => setMode(mode === 'light' ? 'dark' : 'light')} />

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

          <RandomMealButton onClick={handleRandomMeal} loading={loading} />

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
              <CircularProgress color="primary" size={60} thickness={3} />
            </Box>
          ) : (
            <RecipeGrid
              meals={meals}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onClick={openModal}
            />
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
