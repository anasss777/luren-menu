import firebase from "@/firebase";
import { Category } from "@/types/category";
import { ItemsOrder } from "@/types/meal";

const API_URL = "https://www.lurenkw.com/luren-api/categories";

// Fetch all categories
export async function getCategories(): Promise<Category[]> {
  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// Fetch category by ID
export async function getCategoryById(id: number): Promise<Category> {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/id/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// Create a new category
export async function createCategory(newCategory: Omit<Category, "id">) {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newCategory),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function updateCategory(data: {
  id: number;
  name_ar?: string;
  name_en?: string;
  sort_order?: number;
}) {
  try {
    const token = await firebase.auth().currentUser?.getIdToken();
    const { id, name_ar, name_en, sort_order } = data;

    const res = await fetch(`${API_URL}/id/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name_ar, name_en, sort_order }),
    });

    if (!res.ok) {
      throw new Error("Failed to update category");
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

// Reorder categories sorting
export async function reorderCategories(itemsOrder: ItemsOrder[]) {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/reorder_categories`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ itemsOrder }),
  });

  if (!res.ok) {
    const errorMessage = `Error: ${res.status} ${res.statusText}`;
    throw new Error(errorMessage);
  }

  return res.json();
}

// Delete a category by ID
export async function deleteCategory(
  category: Category,
): Promise<{ message: string }> {
  // 1. Delete the image from firebase Storage
  // if (
  //   category.photo &&
  //   category.photo?.startsWith("https://firebasestorage.googleapis.com/")
  // ) {
  //   firebase
  //     .storage()
  //     .refFromURL(category.photo)
  //     .delete()
  //     .then(() => {
  //       console.log(
  //         "Category's image deleted successfully from Firebase Storage!"
  //       );
  //     })
  //     .catch((error: unknown) => {
  //       console.log("Error deleting image from Firebase Storage: ", error);
  //     });
  // }

  // 2. Delete the category from DB

  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/${category.id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
