import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (!favorites || favorites.length === 0) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen flex flex-col items-center justify-center">
        <p className="text-white text-xl mb-4">
          You have no favorite recipes yet.
        </p>
        <Link
          to="/"
          className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded transition"
        >
          Browse Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">Your Favorites</h1>
      <div className="flex flex-wrap gap-6">
        {favorites.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
