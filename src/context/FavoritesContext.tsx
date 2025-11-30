import { createContext, useState, ReactNode, useContext } from "react";
import type { RecipePreview } from "../api/types";

interface FavoritesContextType {
  favorites: RecipePreview[];
  addFavorite: (recipe: RecipePreview) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addFavorite: () => {},
  removeFavorite: () => {},
  isFavorite: () => false,
});

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<RecipePreview[]>([]);

  const addFavorite = (recipe: RecipePreview) => {
    setFavorites((prev) => {
      if (prev.some((r) => r.idMeal === recipe.idMeal)) return prev;
      return [...prev, recipe];
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((r) => r.idMeal !== id));
  };

  const isFavorite = (id: string) => favorites.some((r) => r.idMeal === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
