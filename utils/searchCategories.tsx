import { Category } from "@/types/category";

export const searchCategories = (
  searchTerm: string,
  categories: Category[],
): Category[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return categories.filter(
    (category) =>
      category.name_ar.toLowerCase().includes(lowerCaseSearchTerm) ||
      category.name_en.toLowerCase().includes(lowerCaseSearchTerm),
  );
};
