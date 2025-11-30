import { useCategories } from "../custom_hooks/useCategories";
import CategoryCard from "../components/CategoryCard";

export default function HomePage() {
  const { categories, loading, error } = useCategories();

  if (loading) return <p className="text-white p-6">Loading categories...</p>;
  if (error) return <p className="text-white p-6">{error}</p>;

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">Recipe Categories</h1>
      <div className="flex flex-wrap gap-6">
        {categories.map((cat) => <CategoryCard key={cat.idCategory} category={cat} />)}
      </div>
    </div>
  );
}
