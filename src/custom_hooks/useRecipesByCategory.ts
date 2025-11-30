import { useEffect, useState } from "react";
import { getRecipesByCategory } from "../api/recipe";
import type { RecipePreview } from "../api/types";

export function useRecipesByCategory(category: string) {
  const [recipes, setRecipes] = useState<RecipePreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecipesByCategory(category)
      .then((res) => setRecipes(res.data.meals || []))
      .catch(() => setError("Failed to load recipes"))
      .finally(() => setLoading(false));
  }, [category]);

  return { recipes, loading, error };
}
