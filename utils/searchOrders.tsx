import { FullOrder } from "@/types/orders";

export const searchOrders = (
  searchTerm: string,
  filteredOrders: FullOrder[],
): FullOrder[] => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return filteredOrders?.filter(
    (order) =>
      order.meal_name_ar.toLowerCase().includes(lowerCaseSearchTerm) ||
      order.meal_name_en.toLowerCase().includes(lowerCaseSearchTerm) ||
      order.customer_username.toLowerCase().includes(lowerCaseSearchTerm) ||
      order.address.toLowerCase().includes(`Table #${lowerCaseSearchTerm}`) ||
      order.order_number.toLowerCase().includes(lowerCaseSearchTerm),
  );
};
