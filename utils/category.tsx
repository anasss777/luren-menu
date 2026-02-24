import firebase from "@/firebase";
import { Category } from "@/types/category";

export const getCategories = (onChange: (categories: Category[]) => void) => {
  return firebase
    .firestore()
    .collection("categories")
    .onSnapshot((snapshot) => {
      const categories: Category[] = snapshot.docs.map(
        (doc) =>
          ({
            categoryId: doc.id,
            ...doc.data(),
          }) as Category,
      );

      onChange(categories);
    });
};

type Props = {
  nameAr: string;
  nameEn: string;
};

export const addCategory = async ({ nameAr, nameEn }: Props) => {
  const categoriesRef = firebase.firestore().collection("categories");

  // Get the current number of documents in the collection
  const snapshot = await categoriesRef.get();
  const count = snapshot.size; // The number of documents in the collection

  const categoryRef = categoriesRef.doc();

  await categoryRef.set({
    categoryId: categoryRef.id,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    nameAr,
    nameEn,
    rank: count + 1, // Set the rank as the number of documents + 1
  });
};

type EditProps = {
  categoryId: string;
  nameAr: string;
  nameEn: string;
};

export const EditCategory = async ({
  categoryId,
  nameAr,
  nameEn,
}: EditProps) => {
  const categoryRef = firebase
    .firestore()
    .collection("categories")
    .doc(categoryId);

  // Fetch the current data of the category
  const doc = await categoryRef.get();
  if (!doc.exists) {
    console.log("Category does not exist!");
    return;
  }

  // update data
  categoryRef
    .update({
      nameAr,
      nameEn,
    })
    .then(() => {
      console.log("Category updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating Category: ", error);
    });
};

export const EditCategories = async (categories: Category[]) => {
  const db = firebase.firestore();
  const batch = db.batch();

  categories.forEach(({ categoryId, nameAr, nameEn, rank }) => {
    const categoryRef = db.collection("categories").doc(categoryId);

    // Update the document with the new data
    batch.update(categoryRef, {
      nameAr,
      nameEn,
      rank,
    });
  });

  // Commit the batch
  try {
    await batch.commit();
    console.log("Categories updated successfully.");
  } catch (error) {
    console.error("Error updating categories: ", error);
  }
};

export const deleteCategory = (category: Category) => {
  const categoryRef = firebase
    .firestore()
    .collection("categories")
    .doc(category.categoryId);

  categoryRef
    .get()
    .then(async (doc: firebase.firestore.DocumentSnapshot) => {
      if (doc.exists) {
        // Delete category from Firestore
        categoryRef
          .delete()
          .then(() => {
            console.log("Category deleted successfully.");
          })
          .catch((error: any) => {
            console.error("Error deleting category: ", error);
          });
      } else {
        console.log("No such document!");
      }
    })
    .catch((error: any) => {
      console.log("Error getting document:", error);
    });
};
