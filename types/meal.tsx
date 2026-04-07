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
  is_available: number;
  created_at: string;
};

export type Product = {
  productId: string;
  createdAt: Timestamp;
  image: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories: FCategory[];
  category: FCategory;
  price: string;
  isActive: boolean;
};

export type ItemsOrder = {
  id: number;
  order: number;
};
