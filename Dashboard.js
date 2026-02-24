import React, { useEffect, useState } from "react";
import { fetchRecipes } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("rating");
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const recipesPerPage = 6;

  useEffect(() => {
    const loadRecipes = async () => {
      const data = await fetchRecipes();
      setRecipes(data);
    };
    loadRecipes();
  }, []);

  const cuisines = ["All", ...new Set(recipes.map(r => r.cuisine))];

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  let filteredRecipes = recipes.filter(recipe =>
    (filter === "All" || recipe.cuisine === filter) &&
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "rating") {
    filteredRecipes.sort((a, b) => b.rating - a.rating);
  } else if (sort === "time") {
    filteredRecipes.sort((a, b) => a.prep_time - b.prep_time);
  }

  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  return (
    <div className={darkMode ? "dashboard dark" : "dashboard"}>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>🍽️ FoodieHub</h2>
        <button onClick={() => setDarkMode(!darkMode)} className="toggle-btn">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      {/* HERO */}
      <div className="hero">
        <h1>Explore Global Recipes</h1>
        <p>Find your next favorite dish</p>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="rating">Sort by Rating</option>
          <option value="time">Sort by Prep Time</option>
        </select>

        <div className="filters">
          {cuisines.map((cuisine, index) => (
            <button
              key={index}
              className={filter === cuisine ? "active" : ""}
              onClick={() => setFilter(cuisine)}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      {/* CARDS */}
      <div className="card-container">
        {currentRecipes.map(recipe => (
          <div key={recipe.id} className="card">
            <img src={recipe.image} alt={recipe.name} />
            <div className="card-content">
              <h3>{recipe.name}</h3>
              <p>{recipe.cuisine}</p>
              <p>⭐ {recipe.rating}</p>
              <p>{recipe.prep_time} mins</p>
              <button
                className={favorites.includes(recipe.id) ? "fav active" : "fav"}
                onClick={() => toggleFavorite(recipe.id)}
              >
                ❤️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? "page active" : "page"}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;
