import firebase from "@/firebase";
import { OrderItem } from "@/types/orderItems";
import {
  CreateOrderPayload,
  CreateOrderPayload2,
  FullOrder,
  Order,
} from "@/types/orders";

const API_URL_ORDERS = "https://www.lurenkw.com/luren-api/orders";
// const API_URL_ORDERS = "http://localhost:3001/orders";
const API_URL_ORDER_ITEMS = "https://www.lurenkw.com/luren-api/order_items";
// const API_URL_ORDER_ITEMS = "http://localhost:3001/order_items";

// Get order by order's number
export async function getOrdersByOrderNumber(
  orderNumber: string,
  auth_id: string,
): Promise<FullOrder[]> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL_ORDERS}/order_number/${orderNumber}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ auth_id }),
  });
  if (!res.ok) throw new Error("Failed to fetch orders by order number");
  return res.json();
}

// Get order by username
export async function getOrdersByUsername(
  username: string,
  auth_id: string,
): Promise<FullOrder[]> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL_ORDERS}/username/${username}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ auth_id }),
  });
  if (!res.ok) throw new Error("Failed to fetch orders by username");
  return res.json();
}

// Get order by username
export async function getAllOrders(): Promise<FullOrder[]> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL_ORDERS}/all`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch all orders");
  return res.json();
}

// Create new order
export async function createOrder(order: CreateOrderPayload): Promise<Order> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL_ORDERS}/online`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

// Create new order
export async function createOrder2(order: CreateOrderPayload2): Promise<Order> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL_ORDERS}/restaurant`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

// Create a new order item
export const createOrderItem = async (
  item: Omit<OrderItem, "id" | "updated_at">,
  auth_id: string,
  customer_id: number,
): Promise<OrderItem> => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(API_URL_ORDER_ITEMS, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...item, auth_id, customer_id }),
  });
  if (!res.ok) throw new Error("Failed to create order item");
  return res.json();
};

// Update order
export async function updateOrder(data: Partial<Order>) {
  try {
    const token = await firebase.auth().currentUser?.getIdToken();
    const { id } = data;

    const res = await fetch(`${API_URL_ORDERS}/id/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to update order");
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
