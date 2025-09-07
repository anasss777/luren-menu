import firebase from "@/firebase";
import { arrayRemove, arrayUnion } from "firebase/firestore";

type EditProps = {
  userId: string;
  name: string;
  phoneNumber: number;
  gender: string;
  country: string;
};

export const EditProfileInfo = async ({
  userId,
  name,
  phoneNumber,
  gender,
  country,
}: EditProps) => {
  const profileRef = firebase.firestore().collection("profiles").doc(userId);

  // Fetch the current data of the profile
  const doc = await profileRef.get();
  if (!doc.exists) {
    console.log("Profile does not exist!");
    return;
  }

  // update data
  profileRef
    .update({
      name,
      phoneNumber,
      gender,
      country,
    })
    .then(() => {
      console.log("Profile updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating Profile: ", error);
    });
};

type Props = {
  image: File;
  oldImage: string;
  profileId: string;
};

export const updateProfileImage = async ({
  image,
  profileId,
  oldImage,
}: Props) => {
  const profileRef = firebase.firestore().collection("profiles").doc(profileId);

  // Fetch the current data of the profile
  const doc = await profileRef.get();
  if (!doc.exists) {
    console.log("Profile does not exist!");
    return;
  }

  if (image) {
    // Create a reference to the file in Firebase Storage
    let timestamp = new Date().getTime();
    const storageRef = firebase.storage().ref();
    const newImageRef = storageRef.child(
      `images/profiles/${image.name}${timestamp}`
    );

    // Upload the new image to Firebase Storage
    newImageRef.put(image).then((snapshot) => {
      console.log(`Uploaded a ${image.name} image!`);

      // Delete profile's old image from Firebase Storage
      if (oldImage) {
        firebase
          .storage()
          .refFromURL(oldImage)
          .delete()
          .then(() => {
            console.log(
              "Profile's old image deleted successfully from Firebase Storage!"
            );
          })
          .catch((error: any) => {
            console.log(
              "Error deleting old image from Firebase Storage: ",
              error
            );
          });
      }

      // Get the download URL of the image and update the profile in Firestore
      snapshot.ref.getDownloadURL().then((downloadURL) => {
        profileRef
          .update({
            profileImage: downloadURL,
          })
          .then(() => {
            console.log("Profile updated successfully.");
          })
          .catch((error) => {
            console.error("Error updating profile: ", error);
          });
      });
    });
  }
};
