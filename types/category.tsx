import { Timestamp } from "firebase/firestore";

export type Category = {
  id: number; // categoryId: string; in Firestore
  name_ar: string; // nameAr: string; in Firestore
  name_en: string; // nameEn: string; in Firestore
  sort_order: number; // rank: number; in Firestore
  created_at: string; // createdAt: Timestamp; in Firestore
};

export type FCategory = {
  categoryId: string;
  nameAr: string;
  nameEn: string;
  rank: number;
  createdAt: Timestamp;
};
