import React, { createContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { extractErrorMessage } from "../utils/errorHandler";

export const AuthContext = createContext(null);

async function fetchUserRole(uid) {
  // Convention: roles stored at `users/{uid}` with field `role`
  // Example doc: { role: "admin" } OR { role: "user" }
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return typeof data?.role === "string" ? data.role : null;
  } catch (error) {
    console.error("Error fetching user role:", error);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u?.uid) {
        try {
          const r = await fetchUserRole(u.uid);
          setRole(r ?? "user");
        } catch (error) {
          console.error("Error setting role:", error);
          setRole("user");
        }
      } else {
        setRole(null);
      }
      setInitializing(false);
    });
    return unsub;
  }, []);

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Role will be fetched automatically by onAuthStateChanged
      return userCredential;
    } catch (error) {
      // Transform Firebase error to user-friendly message
      const friendlyError = new Error(extractErrorMessage(error));
      friendlyError.code = error.code;
      throw friendlyError;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      const friendlyError = new Error(extractErrorMessage(error));
      throw friendlyError;
    }
  };

  const value = useMemo(
    () => ({
      initializing,
      user,
      role,
      login,
      logout,
    }),
    [initializing, user, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
