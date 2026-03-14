import firebase from "@/firebase";
import { AddCartPayload } from "@/types/cart";

const API_URL = "https://luren-api.vercel.app/carts";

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
