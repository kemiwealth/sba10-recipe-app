import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RecipesPages from "./pages/RecipesPages";
import RecipeDetails from "./pages/RecipeDetails";
import FavoritesPage from "./pages/FavoritesPage";
import Search from "./pages/Search";
import NavBar from "./components/NavBar";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:name" element={<RecipesPages />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/search/:query" element={<Search />} />
      </Routes>
    </>
  );
}
