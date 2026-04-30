export type Cart = {
  id: number;
  customer_id: number;
  customer_username: string;
  meal_id: number;
  quantity: number;
  created_at: string;
  updated_at: string;
};

export type CartItem = {
  id: number;
  meal_id: number;
  customer_id: number;
  customer_username: string;
  meal_name_ar: string;
  meal_name_en: string;
  meal_description_ar: string;
  meal_description_en: string;
  price: number;
  discount: number;
  photo: string;
  meal_categories_ar: string;
  meal_categories_en: string;
  quantity: number;
  created_at: string;
};

export type AddCartPayload = {
  customer_id: number;
  customer_username: string;
  meal_id: number;
  quantity: number;
  created_at: string;
  auth_id: string;
};
