"use client";

import { createContext, useContext, useEffect, useState } from "react";
import firebase from "@/firebase";
import { User } from "@/types/user";
import { getCurrentUser } from "@/utils/profile";

export interface AuthContextType {
  authedUser: User | null;
  setAuthedUser: React.Dispatch<React.SetStateAction<User | null>>;
  user: firebase.User | null | undefined;
  setUser: React.Dispatch<
    React.SetStateAction<firebase.User | null | undefined>
  >;
  isUserLoading: boolean;
  isAdmin: boolean;
  isChef: boolean;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authedUser, setAuthedUser] = useState<User | null>(null);
  const [user, setUser] = useState<firebase.User | null | undefined>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isChef, setIsChef] = useState(false);
  const [isUserLoading, setIsUserLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const data = await getCurrentUser();
      setAuthedUser(data);
    } catch {
      setAuthedUser(null);
    } finally {
      setIsUserLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribeAuth = firebase.auth().onAuthStateChanged(async (user) => {
      setUser(user);

      try {
        if (!user) {
          // Logged out
          setAuthedUser(null);
          setIsAdmin(false);
          setIsChef(false);
          return;
        }

        const currentUser = await getCurrentUser();

        if (!currentUser) {
          // Auth user exists but no DB record
          setAuthedUser(null);
          setIsAdmin(false);
          setIsChef(false);
          return;
        }

        setAuthedUser(currentUser);
        setIsAdmin(!!currentUser.is_admin);
        setIsChef(!!currentUser.is_chef);
      } catch (error) {
        console.error("Failed to load user:", error);
        setAuthedUser(null);
        setIsAdmin(false);
        setIsChef(false);
      } finally {
        setIsUserLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authedUser,
        setAuthedUser,
        user,
        setUser,
        isUserLoading,
        isAdmin,
        isChef,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider!");
  }
  return context;
}
