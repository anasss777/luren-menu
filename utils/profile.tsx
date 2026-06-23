import firebase from "@/firebase";
import { EditUserPayload, User } from "@/types/user";

const API_URL = "https://www.lurenkw.com/luren-api/users";

export const getAllUsers = async (): Promise<User[]> => {
  const token = await firebase.auth().currentUser?.getIdToken();

  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch all users");
  }

  return data;
};

export const getUsersPhones = async (): Promise<string[]> => {
  const res = await fetch(`${API_URL}/phones`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_TOKEN}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch phone numbers");
  }

  return data;
};

export const getUsersUsernames = async (): Promise<string[]> => {
  const res = await fetch(`${API_URL}/usernames`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_TOKEN}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch usernames");
  }

  return data;
};

export const getCurrentUser = async (): Promise<User> => {
  const user = firebase.auth().currentUser;

  if (!user) {
    throw new Error("Not authenticated");
  }

  const token = await user.getIdToken();

  const res = await fetch(`${API_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Failed to fetch user");
  }

  return data;
};

type CreateUserPayload = {
  name: string;
  username: string;
  email: string;
  phone?: string;
  photo?: string;
  address?: string;
  auth_id: string;
  is_admin?: boolean;
  is_chef?: boolean;
  created_at: string;
  token: string;
};

export const createUser = async (payload: CreateUserPayload) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${payload.token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create user");
  }

  return data;
};

export async function updateUserByUsername(
  username: string,
  updates: EditUserPayload,
) {
  try {
    const token = await firebase.auth().currentUser?.getIdToken();

    const res = await fetch(`${API_URL}/username/${username}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });

    if (!res.ok) {
      throw new Error("Failed to update user");
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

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

export const updateProfileImage = async (
  id: number,
  customerName: string,
  image: File | undefined,
  imageURL: string | undefined,
  auth_id: string,
) => {
  const token = await firebase.auth().currentUser?.getIdToken();

  if (image) {
    // Delete old photo
    if (
      imageURL &&
      imageURL.startsWith("https://firebasestorage.googleapis.com/")
    ) {
      firebase
        .storage()
        .refFromURL(imageURL)
        .delete()
        .then(() => {
          console.log(
            "Profile's image deleted successfully from Firebase Storage!",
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
      `images/profiles/${auth_id}/${
        customerName.replace(/\//g, "-") || image.name
      }${timestamp}`,
    );

    // Upload image to Firebase Storage and get the download URL
    const snapshot = await newImageRef.put(image);
    const downloadURL = await snapshot.ref.getDownloadURL();

    // Set the download URL in imageURL
    imageURL = downloadURL;
  }

  const res = await fetch(`${API_URL}/profile_photo/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ photo: imageURL, auth_id }),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
};

export const deleteProfileImage = async (
  id: number,
  profileImage: string | undefined,
  auth_id: string,
) => {
  const token = await firebase.auth().currentUser?.getIdToken();

  // Delete profile photo
  if (
    profileImage &&
    profileImage.startsWith("https://firebasestorage.googleapis.com/")
  ) {
    firebase
      .storage()
      .refFromURL(profileImage)
      .delete()
      .then(() => {
        console.log(
          "Profile's image deleted successfully from Firebase Storage!",
        );
      })
      .catch((error: unknown) => {
        console.log("Error deleting image from Firebase Storage: ", error);
      });
  }

  const res = await fetch(`${API_URL}/profile_photo/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ photo: "", auth_id }),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
};
