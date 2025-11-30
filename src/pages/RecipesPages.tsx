import { useParams } from "react-router-dom";
import { useRecipesByCategory } from "../custom_hooks/useRecipesByCategory";
import RecipeCard from "../components/RecipeCard";

export default function RecipesPages() {
  const { name } = useParams<{ name: string }>();
  const { recipes, loading, error } = useRecipesByCategory(name!);

  if (loading) return <p className="text-white p-6">Loading recipes...</p>;
  if (error) return <p className="text-white p-6">{error}</p>;

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">{name} Recipes</h1>
      <div className="flex flex-wrap gap-6">
        {recipes.map((rec) => <RecipeCard key={rec.idMeal} recipe={rec} />)}
      </div>
    </div>
  );
}
