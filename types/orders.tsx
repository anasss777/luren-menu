export type OrderStatus =
  | "pending"
  | "accepted"
  | "shipped"
  | "received"
  | "canceled";
export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

export type Order = {
  id: number;
  order_number: string;
  note?: string;
  payment_status: PaymentStatus;
  price: number;
  discount: number;
  status: OrderStatus;
  customer_id: number;
  customer_username: string;
  customer_auth_id: string;
  payment_token: string;
  paymentURL: string;
  service_charges: number;
  address: string;
  delivery_method: string;
  payment_method: string;
  created_at: string;
  updated_at: string;
  accepted_at: string;
  shipped_at: string;
  received_at: string;
  canceled_at: string;
};

export type FullOrder = {
  id: number;
  order_number: string;
  note?: string;
  payment_status: PaymentStatus;
  order_price: number;
  order_discount: number;
  status: OrderStatus;
  customer_id: number;
  customer_username: string;
  customer_auth_id: string;
  payment_token: string;
  paymentURL: string;
  service_charges: number;
  address: string;
  delivery_method: string;
  payment_method: string;
  created_at: string;
  updated_at: string;
  accepted_at: string;
  shipped_at: string;
  received_at: string;
  canceled_at: string;

  meal_id: number;
  meal_name_ar: string;
  meal_name_en: string;
  meal_description_ar: string;
  meal_description_en: string;
  meal_price: number;
  meal_discount: number;
  photo: string;

  meal_categories_ids: string;
  meal_categories_ar: string;
  meal_categories_en: string;

  quantity: number;
  order_item_discount: number;
  order_item_price: number;
};

export type CreateOrderPayload = Omit<
  Order,
  | "id"
  | "updated_at"
  | "accepted_at"
  | "shipped_at"
  | "received_at"
  | "canceled_at"
>;

export type CreateOrderPayload2 = Omit<Order, "id" | "updated_at">;
