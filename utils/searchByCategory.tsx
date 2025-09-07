import { Product } from "@/types/product";

export const searchByCategory = (
  categoryName: string,
  products: Product[]
): Product[] => {
  const lowerCaseCategoryName = categoryName.toLowerCase();

  return products.filter((product) =>
    product.categories.some(
      (category) => category.nameEn.toLowerCase() === lowerCaseCategoryName
    )
  );
};
