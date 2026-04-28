import { Timestamp } from "firebase/firestore";
import { Category, FCategory } from "./category";

export type Meal = {
  id: number;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  categories?: Category[];
  price: string;
  photo: string;
  hero_order: number;
  availability: string;
  created_at: string;
};

export type ItemsOrder = {
  id: number;
  order: number;
};
