import { useParams } from "react-router-dom";
import { useRecipeDetails } from "../custom_hooks/useRecipeDetails";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeDetails() {
  const { id } = useParams<{ id: string }>();
  const { recipe, loading, error } = useRecipeDetails(id!);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <p className="text-white p-6">Loading recipe...</p>;
  if (error) return <p className="text-white p-6">{error}</p>;
  if (!recipe) return <p className="text-white p-6">Recipe not found.</p>;

  const ingredients: { ingredient: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) ingredients.push({ ingredient, measure });
  }

  const fav = isFavorite(recipe.idMeal);
  const handleFavorite = () => (fav ? removeFavorite(recipe.idMeal) : addFavorite(recipe));

  return (
    <div className="p-6 bg-gray-900 min-h-screen max-w-3xl mx-auto text-white">
      <h1 className="text-4xl font-bold mb-4">{recipe.strMeal}</h1>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full rounded-xl mb-6 shadow-lg" />

      <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
      <ul className="mb-6">
        {ingredients.map((item, idx) => (
          <li key={idx} className="mb-1">{item.ingredient} - {item.measure}</li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
      <p className="whitespace-pre-line leading-relaxed">{recipe.strInstructions}</p>

      <button
        onClick={handleFavorite}
        className="mt-6 px-6 py-2 rounded-lg bg-yellow-400 text-gray-900 font-semibold hover:bg-yellow-300 transition-colors"
      >
        {fav ? "💔 Remove from Favorites" : "❤️ Add to Favorites"}
      </button>
    </div>
  );
}
