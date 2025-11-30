import { Link } from "react-router-dom";
import type { RecipePreview } from "../api/types";

export default function RecipeCard({ recipe }: { recipe: RecipePreview }) {
  return (
    <Link to={`/recipe/${recipe.idMeal}`}>
      <div className="w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-36 object-cover" />
        <div className="p-4 text-center">
          <h3 className="text-lg font-semibold text-white">{recipe.strMeal}</h3>
        </div>
      </div>
    </Link>
  );
}
