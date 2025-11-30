import { Link } from "react-router-dom";
import type { Category } from "../api/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to={`/category/${category.strCategory}`}>
      <div className="w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer">
        <img src={category.strCategoryThumb} alt={category.strCategory} className="w-full h-36 object-cover" />
        <div className="p-4 text-center">
          <h3 className="text-lg font-semibold text-white">{category.strCategory}</h3>
        </div>
      </div>
    </Link>
  );
}
