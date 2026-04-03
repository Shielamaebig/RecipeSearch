# 🍳 RecipeSearch

A modern, responsive recipe discovery web application built with React, TypeScript, and Material-UI. Discover, search, and explore thousands of recipes from around the world with an intuitive interface and powerful filtering capabilities.

## ✨ Features

- **🔍 Smart Search**: Search recipes by name or browse by first letter
- **🏷️ Advanced Filtering**: Filter recipes by categories, cuisines, and ingredients
- **🎲 Random Discovery**: Get inspired with random recipe suggestions
- **❤️ Favorites System**: Save your favorite recipes locally
- **🌙 Dark Mode**: Toggle between light and dark themes
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **⚡ Fast & Modern**: Built with Vite for lightning-fast development and builds

## 🚀 Live Demo

[View Live Demo](https://your-demo-url.com) *(Add your deployment URL here)*

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **UI Library**: Material-UI (MUI) v6
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **API**: TheMealDB API
- **Styling**: Emotion (MUI's styling solution)

## 📋 API Endpoints

This project uses [TheMealDB API](https://www.themealdb.com/api.php) for recipe data. Here are the endpoints utilized:

### Base URL
```
https://www.themealdb.com/api/json/v1/1
```

### Endpoints Used

| Endpoint | Method | Description | Parameters |
|----------|--------|-------------|------------|
| `/search.php?s={query}` | GET | Search meals by name | `query`: Meal name to search |
| `/search.php?f={letter}` | GET | Search meals by first letter | `letter`: Single character (a-z) |
| `/filter.php?c={category}` | GET | Filter meals by category | `category`: Category name |
| `/filter.php?a={area}` | GET | Filter meals by area/cuisine | `area`: Area/cuisine name |
| `/filter.php?i={ingredient}` | GET | Filter meals by main ingredient | `ingredient`: Ingredient name |
| `/random.php` | GET | Get a random meal | None |
| `/lookup.php?i={id}` | GET | Get meal details by ID | `id`: Meal ID |
| `/list.php?c=list` | GET | Get all categories | None |
| `/list.php?a=list` | GET | Get all areas/cuisines | None |
| `/list.php?i=list` | GET | Get all ingredients | None |

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # App header with navigation
│   ├── SearchBar.tsx   # Search input component
│   ├── FilterBar.tsx   # Category/area/ingredient filters
│   ├── RecipeCard.tsx  # Individual recipe card
│   ├── RecipeGrid.tsx  # Recipe grid layout
│   ├── RecipeModal.tsx # Recipe details modal
│   └── RandomMealButton.tsx # Random recipe button
├── hooks/              # Custom React hooks
│   ├── useMeals.ts     # Meal data management
│   ├── useMealMetadata.ts # Categories/areas/ingredients
│   └── useFavorites.ts # Favorites management
├── services/           # API service layer
│   └── mealService.ts  # TheMealDB API integration
├── theme/              # Theme configuration
│   └── index.ts        # MUI theme setup
├── types/              # TypeScript type definitions
│   └── index.ts        # Meal and app types
└── App.tsx             # Main application component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/recipe-search.git
   cd recipe-search
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Linting

```bash
npm run lint
```

## 🎨 Architecture & Best Practices

### Separation of Concerns
- **Services Layer**: All API calls are centralized in `mealService.ts`
- **Custom Hooks**: Business logic separated into reusable hooks
- **Component Composition**: UI broken into focused, reusable components

### State Management
- **Local State**: React's `useState` for component-level state
- **Custom Hooks**: Encapsulated stateful logic for meals, metadata, and favorites
- **LocalStorage**: Persistent favorites storage

### Type Safety
- Full TypeScript implementation
- Strict type checking enabled
- Comprehensive type definitions for API responses

### Performance Optimizations
- React.memo for expensive components
- useMemo for theme computation
- Efficient re-rendering with proper dependency arrays

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory (optional):

```env
# TheMealDB API base URL (already configured)
VITE_API_BASE_URL=https://www.themealdb.com/api/json/v1/1
```

### Theme Customization

Modify `src/theme/index.ts` to customize colors, typography, and component styles.

## 📱 Features in Detail

### Search & Discovery
- **Text Search**: Find recipes by name
- **Letter Browse**: Explore recipes starting with specific letters
- **Category Filter**: Browse by meal categories (Dessert, Seafood, etc.)
- **Cuisine Filter**: Discover recipes from different countries/cuisines
- **Ingredient Filter**: Find recipes containing specific ingredients

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Loading States**: Smooth loading indicators during API calls
- **Error Handling**: Graceful error messages and fallbacks
- **Accessibility**: ARIA labels and keyboard navigation support

### Personalization
- **Favorites**: Heart recipes to save them locally
- **Dark Mode**: Toggle between light and dark themes
- **Persistent Settings**: Theme preference saved in localStorage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for providing the comprehensive recipe API
- [Material-UI](https://mui.com/) for the beautiful component library
- [Vite](https://vitejs.dev/) for the blazing fast build tool

## 📞 Support

If you have any questions or issues, please open an issue on GitHub or contact the maintainers.

---

**Made with ❤️ and lots of delicious recipes**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
