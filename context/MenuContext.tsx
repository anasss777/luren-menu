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

  categories: Category[];
  isCategoriesLoading: boolean;
  refreshCategories: () => Promise<void>;

  getMealsByCategory: (categoryNameEn: string) => Meal[];
  getCategoryByNameEn: (categoryNameEn: string) => Category | undefined;

  cartItems: CartItem[];
  isCartItemsLoading: boolean;
  refreshUserCartItems: () => Promise<void>;

  userOrders: FullOrder[] | undefined;
  isUserOrdersLoading: boolean;
  mutateUserOrders: KeyedMutator<FullOrder[]>;

  allOrders: FullOrder[];
  isAllOrdersLoading: boolean;
  refreshAllOrders: () => Promise<void>;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [allOrders, setAllOrders] = useState<FullOrder[]>([]);
  const [isMealsLoading, setIsMealsLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isCartItemsLoading, setIsCartItemsLoading] = useState(true);
  const [isAllOrdersLoading, setIsAllOrdersLoading] = useState(true);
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

  const refreshUserCartItems = async () => {
    if (authedUser) {
      setIsCartItemsLoading(true);
      const fetchedCartItems = await getCartItemsByUserId(
        authedUser?.id,
        authedUser?.auth_id,
      );
      setCartItems(fetchedCartItems);
      setIsCartItemsLoading(false);
    }
  };

  const {
    data: userOrders,
    isLoading: isUserOrdersLoading,
    mutate: mutateUserOrders,
  } = useSWR(
    // Only trigger the request if the user is authenticated
    authedUser
      ? `https://luren-api.vercel.app/orders/username/${authedUser?.username}`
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
    refreshAllOrders();
  }, [authedUser]);

  useEffect(() => {
    refreshUserCartItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

        categories,
        refreshCategories,
        isCategoriesLoading,

        getMealsByCategory,
        getCategoryByNameEn,

        cartItems,
        isCartItemsLoading,
        refreshUserCartItems,

        userOrders,
        isUserOrdersLoading,
        mutateUserOrders,

        allOrders,
        isAllOrdersLoading,
        refreshAllOrders,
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
