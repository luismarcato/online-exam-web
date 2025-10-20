import LoadingScreen from "@/components/common/LoadingScreen";
import api from "@/services/api";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  name: string;
  role: string;
}

interface AuthContextData {
  user: User | null;
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUserFromStorage() {
      const token = localStorage.getItem("accessToken");
      const userData = localStorage.getItem("user");

      if (token && userData) {
        try {
          api.defaults.headers.Authorization = `Bearer ${token}`;
          setUser(JSON.parse(userData));
        } catch (error) {
          console.error("Failed to parse user data from localStorage", error);
          localStorage.clear();
        }
      }
      setLoading(false);
    }

    loadUserFromStorage();
  }, []);

  useEffect(() => {
    function handleLogoutEvent() {
      logout();
    }

    window.addEventListener("auth:logout", handleLogoutEvent);

    return () => window.removeEventListener("auth:logout", handleLogoutEvent);
  }, []);

  async function signIn({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    const { data } = await api.post("/auth/login", { email, password });

    localStorage.setItem("accessToken", data.access_token);
    localStorage.setItem("user", JSON.stringify(data.user));
    api.defaults.headers.Authorization = `Bearer ${data.access_token}`;
    setUser(data.user);

    navigate(data.user.role === "STUDENT" ? "/provas" : "/provas/criar");
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    delete api.defaults.headers.Authorization;
    setUser(null);
    navigate("/entrar", { replace: true });
  }

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        logout,
        isAuthenticated: !!user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

