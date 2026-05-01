import { createContext, useContext, useMemo, useState } from "react";
import { User } from "../types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const loadStored = () => {
  const token = localStorage.getItem("nv-token");
  const userRaw = localStorage.getItem("nv-user");
  return {
    token,
    user: userRaw ? (JSON.parse(userRaw) as User) : null
  };
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const stored = loadStored();
  const [token, setToken] = useState<string | null>(stored.token);
  const [user, setUser] = useState<User | null>(stored.user);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem("nv-token", newToken);
    localStorage.setItem("nv-user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("nv-token");
    localStorage.removeItem("nv-user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      logout
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
