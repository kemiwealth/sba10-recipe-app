import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchRecipes } from "../api/recipe";
import RecipeCard from "../components/RecipeCard";

export default function Search() {
  const { query } = useParams<{ query: string }>();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSearch() {
      setLoading(true);
      const res = await searchRecipes(query!);
      setResults(res.data.meals || []);
      setLoading(false);
    }

    fetchSearch();
  }, [query]);

  if (loading) return <p className="text-white p-6">Searching...</p>;
  if (!results || results.length === 0)
    return <p className="text-white p-6">No results found for "{query}".</p>;

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">Search Results for "{query}"</h1>
      <div className="flex flex-wrap gap-6">
        {results.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
