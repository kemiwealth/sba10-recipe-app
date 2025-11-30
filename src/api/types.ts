export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface RecipePreview {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface RecipeDetail extends RecipePreview {
  strInstructions: string;
  strCategory: string;
  strArea: string;
  [key: string]: any; // for ingredients/measures
}
