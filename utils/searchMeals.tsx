import { Meal } from "@/types/meal";

export const searchMeals = (searchTerm: string, meals: Meal[]): Meal[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return meals.filter(
    (meal) =>
      meal.name_ar.toLowerCase().includes(lowerCaseSearchTerm) ||
      meal.name_en.toLowerCase().includes(lowerCaseSearchTerm),
  );
};
