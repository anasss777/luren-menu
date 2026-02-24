"use client";

import { createContext, useContext, useEffect, useState } from "react";
import firebase from "@/firebase";
import { Profile } from "@/types/profile";

export interface contextType {
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  isChef: boolean;
  setIsChef: React.Dispatch<React.SetStateAction<boolean>>;
}

export const TheContext = createContext<contextType | undefined>(undefined);

export const AuthProvider = ({ children }: any) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isChef, setIsChef] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = firebase.auth().onAuthStateChanged(async (user) => {
      if (user) {
        const profileRef = firebase
          .firestore()
          .collection("profiles")
          .doc(user.uid);
        const profileDoc = await profileRef.get();

        if (profileDoc.exists) {
          const profileData = profileDoc.data() as Profile;
          setIsAdmin(profileData?.isAdmin);
          setIsChef(profileData?.isChef);
        } else {
          setIsAdmin(false);
          setIsChef(false);
        }
      } else {
        setIsAdmin(false);
        setIsChef(false);
      }
    });

    // Cleanup function to unsubscribe from the auth listener
    return () => unsubscribeAuth();
  }, []);

  return (
    <TheContext.Provider value={{ isAdmin, setIsAdmin, isChef, setIsChef }}>
      {children}
    </TheContext.Provider>
  );
};

export function useAuthContext() {
  const context = useContext(TheContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider!");
  }

  return context;
}
