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
import { getHeroMeals, getMeals } from "@/utils/product";
import { CartItem } from "@/types/cart";
import { getCartItemsByUserId } from "@/utils/cart";
import { useAuthContext } from "./AuthContext";
import { FullOrder } from "@/types/orders";
import { getAllOrders, getOrdersByUsername } from "@/utils/orders";
import useSWR, { KeyedMutator } from "swr";

type MenuContextType = {
  meals: Meal[];
  isMealsLoading: boolean;
  refreshMeals: () => Promise<void>;

  heroMeals: Meal[];
  isHeroMealsLoading: boolean;
  refreshHeroMeals: () => Promise<void>;

  categories: Category[];
  isCategoriesLoading: boolean;
  refreshCategories: () => Promise<void>;

  getMealsByCategory: (categoryNameEn: string) => Meal[];
  getCategoryByNameEn: (categoryNameEn: string) => Category | undefined;

  userCart: CartItem[];
  isUserCartLoading: boolean;
  mutateUserCart: KeyedMutator<any>;

  userOrders: FullOrder[] | undefined;
  isUserOrdersLoading: boolean;
  mutateUserOrders: KeyedMutator<FullOrder[]>;

  allOrders: FullOrder[];
  isAllOrdersLoading: boolean;
  refreshAllOrders: () => Promise<void>;

  orderMeals: Meal[];
  setOrderMeals: React.Dispatch<React.SetStateAction<Meal[]>>;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [heroMeals, setHeroMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [allOrders, setAllOrders] = useState<FullOrder[]>([]);
  const [isMealsLoading, setIsMealsLoading] = useState(true);
  const [isHeroMealsLoading, setIsHeroMealsLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isAllOrdersLoading, setIsAllOrdersLoading] = useState(true);
  const [orderMeals, setOrderMeals] = useState<Meal[]>([]);
  const { authedUser } = useAuthContext();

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

  const refreshHeroMeals = async () => {
    setIsHeroMealsLoading(true);
    const fetchedHeroMeals = await getHeroMeals();
    setHeroMeals(
      fetchedHeroMeals.sort((a, b) => a.hero_order - b.hero_order).slice(0, 4),
    );
    setIsHeroMealsLoading(false);
  };

  const {
    data: userCart,
    isLoading: isUserCartLoading,
    mutate: mutateUserCart,
  } = useSWR(
    // Only trigger the request if the user is authenticated
    authedUser
      ? `https://www.lurenkw.com/luren-api/carts/customer_id/${authedUser?.id}`
      : null,
    () => getCartItemsByUserId(authedUser?.id || -1, authedUser?.auth_id || ""),
  );

  const {
    data: userOrders,
    isLoading: isUserOrdersLoading,
    mutate: mutateUserOrders,
  } = useSWR(
    // Only trigger the request if the user is authenticated
    authedUser
      ? `https://www.lurenkw.com/luren-api/orders/username/${authedUser?.username}`
      : null,
    () =>
      getOrdersByUsername(
        authedUser?.username as string,
        authedUser?.auth_id || "",
      ),
  );

  const refreshAllOrders = async () => {
    setIsAllOrdersLoading(true);
    const fetchedOrders = await getAllOrders();
    setAllOrders(fetchedOrders);
    setIsAllOrdersLoading(false);
  };

  useEffect(() => {
    refreshCategories();
  }, []);

  useEffect(() => {
    refreshMeals();
  }, []);

  useEffect(() => {
    refreshHeroMeals();
  }, []);

  useEffect(() => {
    refreshAllOrders();
  }, [authedUser]);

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

        heroMeals,
        refreshHeroMeals,
        isHeroMealsLoading,

        categories,
        refreshCategories,
        isCategoriesLoading,

        getMealsByCategory,
        getCategoryByNameEn,

        userCart,
        isUserCartLoading,
        mutateUserCart,

        userOrders,
        isUserOrdersLoading,
        mutateUserOrders,

        allOrders,
        isAllOrdersLoading,
        refreshAllOrders,

        orderMeals,
        setOrderMeals,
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
