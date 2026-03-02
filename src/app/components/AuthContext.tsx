import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import {
  login as apiLogin,
  logout as apiLogout,
  setAuthToken,
  clearAuthToken,
  getAuthToken,
} from "../../constant/api";

type User = {
  name: string;
  email: string;
} | null;

type AuthContextValue = {
  user: User;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const AUTH_STORAGE_KEY = "selfix_user";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  });

  const login = async (email: string, password: string) => {
    const response = await apiLogin({ username: email, password });

    // Store bearer token centrally so all API calls are authenticated
    setAuthToken(response.bearer_token || response.token);

    const name = email.includes("@") ? email.split("@")[0] : "User";
    const nextUser: User = { name, email };
    setUser(nextUser);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      window.localStorage.setItem("selfix_token", getAuthToken() ?? "");
    } catch {
      // ignore storage errors
    }
  };

  const signup = async (name: string, email: string, _password: string) => {
    const nextUser: User = { name, email };
    setUser(nextUser);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
  };

  const logout = async () => {
    try {
      const token = getAuthToken() || window.localStorage.getItem("selfix_token") || "";
      if (token) {
        await apiLogout(token);
      }
    } catch {
      // ignore backend logout errors, still clear client state
    } finally {
      clearAuthToken();
      setUser(null);
      try {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        window.localStorage.removeItem("selfix_token");
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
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

