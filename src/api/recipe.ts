import axios from "axios";

const API = "https://www.themealdb.com/api/json/v1/1";

export function getCategories() {
  return axios.get(`${API}/categories.php`);
}

export function getRecipesByCategory(category: string) {
  return axios.get(`${API}/filter.php?c=${category}`);
}

export function getRecipeById(id: string) {
  return axios.get(`${API}/lookup.php?i=${id}`);
}

export function searchRecipes(query: string) {
  return axios.get(`${API}/search.php?s=${query}`);
}
