import { Category } from "./category";

export type Meal = {
  id: number;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  categories?: Category[];
  price: string;
  discount: number;
  photo: string;
  hero_order: number;
  availability: string;
  created_at: string;
};

export type MealRank = {
  sort_order: number;
  meals: Meal[];
  link: string;
  categoryNameEn: string;
  categoryNameAr: string;
};

export type ItemsOrder = {
  id: number;
  order: number;
};
