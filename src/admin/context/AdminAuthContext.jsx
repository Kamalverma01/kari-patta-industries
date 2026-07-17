import { createContext, useContext, useMemo, useState } from "react";
import { adminAuthStorageKey, adminCredentials } from "../data/adminSeedData";

const AdminAuthContext = createContext(null);

const readAuthState = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedValue = window.localStorage.getItem(adminAuthStorageKey);
    return storedValue ? JSON.parse(storedValue) : null;
  } catch {
    return null;
  }
};

const writeAuthState = (value) => {
  if (typeof window === "undefined") {
    return;
  }

  if (!value) {
    window.localStorage.removeItem(adminAuthStorageKey);
    return;
  }

  window.localStorage.setItem(adminAuthStorageKey, JSON.stringify(value));
};

export const AdminAuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(readAuthState);

  const login = ({ email, password }) => {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const matchedAccount = adminCredentials.find(
      (credential) => credential.email === normalizedEmail && credential.password === password,
    );

    if (!matchedAccount) {
      return { ok: false, message: "Invalid admin credentials." };
    }

    const profile = {
      email: matchedAccount.email,
      role: matchedAccount.role,
      displayName: matchedAccount.role === "Super Admin" ? "Super Admin" : "Operations Admin",
      signedInAt: new Date().toISOString(),
    };

    setAuthState(profile);
    writeAuthState(profile);

    return { ok: true, message: "Signed in successfully." };
  };

  const logout = () => {
    setAuthState(null);
    writeAuthState(null);
  };

  const isAuthenticated = Boolean(authState?.email);
  const isSuperAdmin = authState?.role === "Super Admin";
  const canManageAdmins = isSuperAdmin;

  const value = useMemo(
    () => ({
      authState,
      isAuthenticated,
      isSuperAdmin,
      canManageAdmins,
      login,
      logout,
    }),
    [authState, canManageAdmins, isAuthenticated, isSuperAdmin],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }

  return context;
};
