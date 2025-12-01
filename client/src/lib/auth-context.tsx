import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { User, UserRoleType } from "@shared/schema";
import { apiRequest } from "./queryClient";

interface AuthContextType {
  user: Omit<User, 'password'> | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (roles: UserRoleType[]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Omit<User, 'password'> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("goandfun_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("goandfun_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const response = await apiRequest("POST", "/api/auth/login", { username, password });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || "Identifiants invalides");
    }
    
    setUser(data.user);
    localStorage.setItem("goandfun_user", JSON.stringify(data.user));
    localStorage.setItem("goandfun_token", data.token);
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest("POST", "/api/auth/logout", {});
    } catch {
    }
    setUser(null);
    localStorage.removeItem("goandfun_user");
    localStorage.removeItem("goandfun_token");
  }, []);

  const hasRole = useCallback(
    (roles: UserRoleType[]) => {
      if (!user) return false;
      return roles.includes(user.role as UserRoleType);
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
