import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function NavBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search/${search}`);
    setSearch("");
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white sticky top-0 z-50 shadow-md">
      <nav className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
        <Link to="/favorites" className="hover:text-yellow-400 transition-colors">Favorites</Link>
      </nav>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes..."
          className="px-3 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-gray-700 hover:bg-yellow-400 text-white transition-colors"
        >
          Search
        </button>
      </form>
    </header>
  );
}