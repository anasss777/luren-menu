import { Category } from "@/types/category";

export const searchCategories = (
  searchTerm: string,
  categories: Category[]
): Category[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return categories.filter(
    (category) =>
      category.nameAr.toLowerCase().includes(lowerCaseSearchTerm) ||
      category.nameEn.toLowerCase().includes(lowerCaseSearchTerm)
  );
};
