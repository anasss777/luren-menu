import firebase from "@/firebase";
import { CreateUser } from "@/types/user";
import { createUser, getCurrentUser } from "./profile";
import { getCurrentDateTime } from "./common";
import { getAuth, fetchSignInMethodsForEmail } from "firebase/auth";

const auth = getAuth();

export const handleSignUp = async ({
  name,
  username,
  email,
  phone,
  address,
  password,
  confirmPassword,
}: CreateUser) => {
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    const userCredential = await firebase
      .auth()
      .createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    if (!user) throw new Error("Firebase user not created");

    const token = await user?.getIdToken();

    // 2️⃣ Create user in MySQL DB
    try {
      await createUser({
        name,
        username,
        email,
        phone: phone?.toString(),
        photo: "-",
        address,
        auth_id: user.uid,
        is_admin: false,
        is_chef: false,
        created_at: getCurrentDateTime(),
        token: token,
      });
    } catch (error) {
      await user?.delete();
      throw error;
    }

    return user;
  } catch (error: any) {
    console.log("Error creating account: " + error.message);
  }
};

export const handleSignIn = async (email: string, password: string) => {
  const db: firebase.firestore.Firestore = firebase.firestore();

  try {
    const userCredential: firebase.auth.UserCredential = await firebase
      .auth()
      .signInWithEmailAndPassword(email, password);
    // The signed-in user info
    const user: firebase.User | null = userCredential.user;

    if (user) {
      // Get user document from Firestore
      const docRef: firebase.firestore.DocumentReference = db
        .collection("profiles")
        .doc(user.uid);
      const doc: firebase.firestore.DocumentSnapshot = await docRef.get();
      if (doc.exists) {
        return user;
      } else {
        console.log("No such document!");
      }
    }
  } catch (error: any) {
    // Handle Errors here
    const errorCode: string = error.code;
    const errorMessage: string = error.message;
    console.log(errorCode, errorMessage);
    return null;
  }
};

export const handleSignInWithGoogle = async () => {
  const provider = new firebase.auth.GoogleAuthProvider();

  try {
    // 1️⃣ Sign in with Google
    const result = await firebase.auth().signInWithPopup(provider);
    const user = result.user;

    if (!user) return null;

    // 2️⃣ Try to get user from MySQL
    try {
      const dbUser = await getCurrentUser();
      return dbUser; // user already exists in MySQL
    } catch {
      // 3️⃣ If not found → create user in MySQL
      const token = await user?.getIdToken();

      await createUser({
        name: user.displayName || "Google User",
        username: user.email?.split("@")[0] ?? `user_${Date.now()}`,
        email: user.email ?? "",
        photo: user.photoURL ?? "",
        auth_id: user.uid, // backend will validate this
        created_at: getCurrentDateTime(),
        token,
      });

      // 4️⃣ Fetch again after creation
      const newUser = await getCurrentUser();
      return newUser;
    }
  } catch (error: any) {
    console.error("Google sign-in failed:", error.message);
    return null;
  }
};

export const handleSignOut = async () => {
  try {
    await firebase.auth().signOut();
    console.log("User signed out.");
    location.reload();
    return true;
  } catch (error) {
    console.error("Error signing out: ", error);
    return false;
  }
};

export const toggleAdmin = async (id: string, isAdmin: boolean) => {
  const profileRef = firebase.firestore().collection("profiles").doc(id);

  profileRef
    .update({
      isAdmin: isAdmin,
    })
    .then(() => {
      console.log("isAdmin updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating isAdmin: ", error);
    });
};

export const toggleChef = async (id: string, isChef: boolean) => {
  const profileRef = firebase.firestore().collection("profiles").doc(id);

  profileRef
    .update({
      isChef: isChef,
    })
    .then(() => {
      console.log("isChef updated successfully.");
    })
    .catch((error) => {
      console.error("Error updating isChef: ", error);
    });
};
