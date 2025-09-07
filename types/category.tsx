import { Timestamp } from "firebase/firestore";

export type Category = {
  categoryId: string;
  createdAt: Timestamp;
  nameAr: string;
  nameEn: string;
  rank: number;
};
