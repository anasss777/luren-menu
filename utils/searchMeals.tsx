import { Meal } from "@/types/meal";

export const searchMeals = (
  searchTerm: string,
  meals: Meal[],
  isMenu?: boolean,
): Meal[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  const filteredMeals = isMenu
    ? meals.filter((m) => m?.photo && m.photo?.length > 0)
    : meals;

  return filteredMeals?.filter(
    (meal) =>
      meal.name_ar.toLowerCase().includes(lowerCaseSearchTerm) ||
      meal.name_en.toLowerCase().includes(lowerCaseSearchTerm),
  );
};
