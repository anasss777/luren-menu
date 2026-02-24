import firebase from "@/firebase";
import { Category } from "@/types/category";
import { Product } from "@/types/product";

export const getProducts = (
  onChange: (products: Product[]) => void,
  onLoaded?: () => void,
) => {
  return firebase
    .firestore()
    .collection("products")
    .where("isActive", "==", true)
    .onSnapshot((snapshot) => {
      const products: Product[] = snapshot.docs.map(
        (doc) =>
          ({
            productId: doc.id,
            ...doc.data(),
          }) as Product,
      );

      onChange(products);
      onLoaded?.();
    });
};

type Props = {
  image?: File;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories: Category[];
  price: string;
  isActive: boolean;
};

export const addProduct = async ({
  image,
  nameAr,
  nameEn,
  descriptionAr,
  descriptionEn,
  categories,
  price,
  isActive,
}: Props) => {
  let newProductRef = firebase.firestore().collection("products").doc();

  await newProductRef.set({
    productId: newProductRef.id,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    nameAr,
    nameEn,
    descriptionAr,
    descriptionEn,
    categories,
    price,
    isActive,
  });

  if (image) {
    // Create a reference to the file in Firebase Storage
    let timestamp = new Date().getTime();
    const storageRef = firebase.storage().ref();
    const newImageRef = storageRef.child(
      `images/products/${image.name}${timestamp}`,
    );

    // Upload image to Firebase Storage
    newImageRef.put(image).then((snapshot) => {
      console.log(`Uploaded a ${image.name} image!`);

      // Get the download URL of the image and update the product in Firestore
      snapshot.ref.getDownloadURL().then((downloadURL) => {
        newProductRef
          .update({
            image: downloadURL,
          })
          .then(() => {
            console.log("Product image updated successfully.");
          })
          .catch((error) => {
            console.error("Error updating Product image: ", error);
          });
      });
    });
  }
};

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

export const deleteProduct = (product: Product) => {
  const productRef = firebase
    .firestore()
    .collection("products")
    .doc(product.productId);

  productRef
    .get()
    .then(async (doc: firebase.firestore.DocumentSnapshot) => {
      if (doc.exists) {
        // Delete product's image from Firebase Storage
        if (product.image) {
          firebase
            .storage()
            .refFromURL(product.image)
            .delete()
            .then(() => {
              console.log(
                "Product's image deleted successfully from Firebase Storage!",
              );
            })
            .catch((error: any) => {
              console.log(
                "Error deleting image from Firebase Storage: ",
                error,
              );
            });
        }

        // Delete product from Firestore
        productRef
          .delete()
          .then(() => {
            console.log("Product deleted successfully.");
          })
          .catch((error: any) => {
            console.error("Error deleting product: ", error);
          });
      } else {
        console.log("No such document!");
      }
    })
    .catch((error: any) => {
      console.log("Error getting document:", error);
    });
};

export const editAllProducts = () => {
  const db = firebase.firestore();
  const collectionRef = db.collection("products");

  collectionRef.get().then((querySnapshot) => {
    querySnapshot.forEach((doc) => {
      const productData = doc.data() as Product;

      // Check if the product has a 'category' field and it's not already an array of categories
      if (productData.category && !Array.isArray(productData.categories)) {
        doc.ref
          .update({
            categories: [productData.category], // Convert 'category' to 'categories' array
            category: firebase.firestore.FieldValue.delete(), // Remove the old 'category' field
          })
          .then(() => {
            console.log(`Product ${doc.id} updated successfully.`);
          })
          .catch((error) => {
            console.error(`Error updating Product ${doc.id}: `, error);
          });
      } else {
        console.log(`Product ${doc.id} already has categories or no category.`);
      }
    });
  });
};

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
