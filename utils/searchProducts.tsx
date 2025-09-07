import { Product } from "@/types/product";

export const searchProductsByName = (
  searchTerm: string,
  products: Product[]
): Product[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return products.filter(
    (product) =>
      product.nameAr.toLowerCase().includes(lowerCaseSearchTerm) ||
      product.nameEn.toLowerCase().includes(lowerCaseSearchTerm)
  );
};
