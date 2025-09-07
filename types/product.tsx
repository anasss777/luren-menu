import { Timestamp } from "firebase/firestore";
import { Category } from "./category";

export type Product = {
  productId: string;
  createdAt: Timestamp;
  image: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories: Category[];
  category: Category;
  price: string;
  isActive: boolean;
};
