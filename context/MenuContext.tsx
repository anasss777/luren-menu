"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Category } from "@/types/category";
import { convertToKebabCase } from "@/utils/common";
import { getCategories } from "@/utils/category";
import { Meal } from "@/types/meal";
import { getMeals } from "@/utils/product";

type MenuContextType = {
  meals: Meal[];
  refreshMeals: () => Promise<void>;
  isMealsLoading: boolean;

  categories: Category[];
  refreshCategories: () => Promise<void>;
  isCategoriesLoading: boolean;

  getMealsByCategory: (categoryNameEn: string) => Meal[];
  getCategoryByNameEn: (categoryNameEn: string) => Category | undefined;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isMealsLoading, setIsMealsLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  const refreshCategories = async () => {
    setIsCategoriesLoading(true);
    const fetchedCategories = await getCategories();
    setCategories(fetchedCategories);
    setIsCategoriesLoading(false);
  };

  const refreshMeals = async () => {
    setIsMealsLoading(true);
    const fetchedMeals = await getMeals();
    setMeals(fetchedMeals);
    setIsMealsLoading(false);
  };

  useEffect(() => {
    refreshCategories();
  }, []);

  useEffect(() => {
    refreshMeals();
  }, []);

  const getMealsByCategory = useCallback(
    (categoryNameEn: string) => {
      return meals.filter((meal) =>
        meal?.categories?.some(
          (category) => convertToKebabCase(category.name_en) === categoryNameEn,
        ),
      );
    },
    [meals],
  );

  const getCategoryByNameEn = useCallback(
    (categoryNameEn: string) => {
      return categories.find(
        (category) => convertToKebabCase(category.name_en) === categoryNameEn,
      );
    },
    [categories],
  );

  return (
    <MenuContext.Provider
      value={{
        meals,
        refreshMeals,
        isMealsLoading,

        categories,
        refreshCategories,
        isCategoriesLoading,

        getMealsByCategory,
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
