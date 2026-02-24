"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import firebase from "@/firebase";
import { Product } from "@/types/product";
import { Category } from "@/types/category";
import { convertToKebabCase } from "@/utils/common";

type MenuContextType = {
  products: Product[];
  isProductsLoading: boolean;

  categories: Category[];
  isCategoriesLoading: boolean;

  getProductsByCategory: (categoryNameEn: string) => Product[];
  getCategoryByNameEn: (categoryNameEn: string) => Category | undefined;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  useEffect(() => {
    const unsubscribeCategories = firebase
      .firestore()
      .collection("categories")
      .onSnapshot((snapshot) => {
        setCategories(
          snapshot.docs.map(
            (doc) =>
              ({
                categoryId: doc.id,
                ...doc.data(),
              }) as Category,
          ),
        );
        setIsCategoriesLoading(false);
      });

    const unsubscribeProducts = firebase
      .firestore()
      .collection("products")
      .onSnapshot((snapshot) => {
        setProducts(
          snapshot.docs.map(
            (doc) =>
              ({
                productId: doc.id,
                ...doc.data(),
              }) as Product,
          ),
        );
        setIsProductsLoading(false);
      });

    return () => {
      unsubscribeCategories();
      unsubscribeProducts();
    };
  }, []);

  const getProductsByCategory = useCallback(
    (categoryNameEn: string) => {
      return products.filter((product) =>
        product.categories.some(
          (category) => convertToKebabCase(category.nameEn) === categoryNameEn,
        ),
      );
    },
    [products],
  );

  const getCategoryByNameEn = useCallback(
    (categoryNameEn: string) => {
      return categories.find(
        (category) => convertToKebabCase(category.nameEn) === categoryNameEn,
      );
    },
    [categories],
  );

  return (
    <MenuContext.Provider
      value={{
        products,
        isProductsLoading,

        categories,
        isCategoriesLoading,

        getProductsByCategory,
        getCategoryByNameEn,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used inside MenuProvider");
  }
  return context;
};
