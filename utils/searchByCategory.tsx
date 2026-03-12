import { Meal } from "@/types/meal";

export const searchByCategory = (
  categoryName: string,
  meals: Meal[],
): Meal[] => {
  const lowerCaseCategoryName = categoryName.toLowerCase();

  return meals.filter((meal) =>
    meal.categories?.some(
      (category) => category.name_en.toLowerCase() === lowerCaseCategoryName,
    ),
  );
};
