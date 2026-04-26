import firebase from "@/firebase";
import { Category } from "@/types/category";
import { ItemsOrder, Meal } from "@/types/meal";
const API_URL = "https://luren-api.vercel.app/meals";
// const API_URL = "http://localhost:3001/meals";

// Fetch all meals
export async function getMeals(): Promise<Meal[]> {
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

// Fetch hero meals
export async function getHeroMeals(): Promise<Meal[]> {
  const res = await fetch(`${API_URL}/hero_meals`, {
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

// Fetch meal by ID
export async function getMealById(id: number): Promise<Meal> {
  const res = await fetch(`${API_URL}/id/${id}`, {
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

// Create a new meal
export async function createMeal(
  newMeal: Omit<Meal, "id">,
  categoriesIDs: number[],
  photoFile: File | undefined,
) {
  if (photoFile) {
    // Create a reference to the file in Firebase Storage
    const timestamp = new Date().getTime();
    const storageRef = firebase.storage().ref();
    const newImageRef = storageRef.child(
      `images/products/${
        newMeal.name_en
          ? newMeal.name_en.replace(/\//g, "-")
          : photoFile.name.replace(/\s/g, "_")
      }_${timestamp}`,
    );

    // Upload image to Firebase Storage and get the download URL
    const snapshot = await newImageRef.put(photoFile);
    const downloadURL = await snapshot.ref.getDownloadURL();

    // Set the download URL in newMealDetails
    newMeal.photo = downloadURL;
  }

  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...newMeal, categoriesIDs }),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

type EditProps = {
  productId: string;
  image?: File;
  oldImage?: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories: Category[];
  price: string;
};

export const EditProduct = async ({
  productId,
  image,
  oldImage,
  nameAr,
  nameEn,
  descriptionAr,
  descriptionEn,
  categories,
  price,
}: EditProps) => {
  const productRef = firebase.firestore().collection("products").doc(productId);

  // Fetch the current data of the product
  const doc = await productRef.get();
  if (!doc.exists) {
    console.log("Product does not exist!");
    return;
  }

  if (image) {
    // Create a reference to the file in Firebase Storage
    let timestamp = new Date().getTime();
    const storageRef = firebase.storage().ref();
    const newImageRef = storageRef.child(
      `images/products/${image.name}${timestamp}`,
    );

    // Upload the new image to Firebase Storage
    newImageRef.put(image).then((snapshot) => {
      console.log(`Uploaded a ${image.name} image!`);

      // Delete product's old image from Firebase Storage
      if (oldImage) {
        firebase
          .storage()
          .refFromURL(oldImage)
          .delete()
          .then(() => {
            console.log(
              "Product's old image deleted successfully from Firebase Storage!",
            );
          })
          .catch((error: any) => {
            console.log(
              "Error deleting old image from Firebase Storage: ",
              error,
            );
          });
      }

      // Get the download URL of the image and update the product in Firestore
      snapshot.ref.getDownloadURL().then((downloadURL) => {
        productRef
          .update({
            image: downloadURL,
          })
          .then(() => {
            console.log("Image updated successfully.");
          })
          .catch((error) => {
            console.error("Error updating Image: ", error);
          });
      });
    });
  }

  // update data
  productRef
    .update({
      nameAr,
      nameEn,
      descriptionAr,
      descriptionEn,
      categories,
      price,
    })
    .then(() => {
      console.log("Product updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating Product: ", error);
    });
};

export async function updateMeal(
  updatedMeal: Partial<Meal>,
  categoriesIDs: number[],
  photoFile: File | undefined,
) {
  if (photoFile) {
    // Delete old photo
    if (
      updatedMeal?.photo &&
      updatedMeal?.photo.startsWith("https://firebasestorage.googleapis.com/")
    ) {
      firebase
        .storage()
        .refFromURL(updatedMeal?.photo)
        .delete()
        .then(() => {
          console.log(
            "Meal's image deleted successfully from Firebase Storage!",
          );
        })
        .catch((error: unknown) => {
          console.log("Error deleting image from Firebase Storage: ", error);
        });
    }

    // Create a reference to the file in Firebase Storage
    const timestamp = new Date().getTime();
    const storageRef = firebase.storage().ref();
    const newImageRef = storageRef.child(
      `images/products/${
        updatedMeal.name_en
          ? updatedMeal.name_en?.replace(/\//g, "-")
          : photoFile.name.replace(/\s/g, "_")
      }_${timestamp}`,
    );

    // Upload image to Firebase Storage and get the download URL
    const snapshot = await newImageRef.put(photoFile);
    const downloadURL = await snapshot.ref.getDownloadURL();

    // Set the download URL in updatedMealDetails
    updatedMeal.photo = downloadURL;
  }

  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/id/${updatedMeal.id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...updatedMeal, categoriesIDs }),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// Reorder hero section items
export async function reorderHerosItems(itemsOrder: ItemsOrder[]) {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/reorder_hero_items`, {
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

export const toggleIsActive = async (id: string, isActive: boolean) => {
  const productRef = firebase.firestore().collection("products").doc(id);

  productRef
    .update({
      isActive: isActive,
    })
    .then(() => {
      console.log("isActive updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating isActive: ", error);
    });
};

export async function deleteMeal(meal: Meal): Promise<{ message: string }> {
  // 1. Delete the image from firebase Storage
  if (
    meal.photo &&
    meal.photo?.startsWith("https://firebasestorage.googleapis.com/")
  ) {
    firebase
      .storage()
      .refFromURL(meal.photo)
      .delete()
      .then(() => {
        console.log("Meal's image deleted successfully from Firebase Storage!");
      })
      .catch((error: unknown) => {
        console.log("Error deleting image from Firebase Storage: ", error);
      });
  }

  // 2. Delete the meal from DB

  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(`${API_URL}/${meal.id}`, {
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
