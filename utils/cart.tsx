import firebase from "@/firebase";
import { AddCartPayload } from "@/types/cart";

const API_URL = "https://www.lurenkw.com/luren-api/carts";
// const API_URL = "http://localhost:3001/carts";

// Get cart items by user ID
export const getCartItemsByUserId = async (id: number, auth_id: string) => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const response = await fetch(`${API_URL}/customer_id/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ auth_id }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || `Failed to Get cart items for user ID: ${id}`,
    );
  }

  return data;
};

// Create a cart item
export const createCart = async (cart: AddCartPayload) => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(cart),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create cart");
  }

  return data;
};

// Update a cart item
export const updateCart = async (
  id: number,
  cart: {
    quantity: number;
    auth_id: string;
  },
) => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const response = await fetch(`${API_URL}/id/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(cart),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to update cart");
  }

  return data;
};

// Delete a cart item
export const deleteCartItem = async (
  id: number,
  auth_id: string,
): Promise<{ message: string }> => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/id/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ auth_id }),
  });
  if (!res.ok) throw new Error("Failed to delete cart item");
  return res.json();
};

// Clear all items from a cart
export const clearCart = async (
  customerId: number,
  auth_id: string,
): Promise<{ message: string }> => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/clear_cart/${customerId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ auth_id }),
  });
  if (!res.ok) throw new Error("Failed to clear cart");
  return res.json();
};
