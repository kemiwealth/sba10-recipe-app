import { useEffect, useState } from "react";
import { getRecipeById } from "../api/recipe";
import type { RecipeDetail } from "../api/types";

export function useRecipeDetails(id: string) {
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getRecipeById(id)
      .then((res) => setRecipe(res.data.meals?.[0] || null))
      .catch(() => setError("Failed to load recipe"))
      .finally(() => setLoading(false));
  }, [id]);

  return { recipe, loading, error };
}
