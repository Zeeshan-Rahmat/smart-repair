import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import { apiRequest, getToken, setToken, clearToken } from "../lib/api";

export interface User {
  id: string;
  username: string;
  email: string;
}

export interface ShopInfo {
  id: string;
  shopName: string;
  shopAddress: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  shopInfo: ShopInfo | null;
  loading: boolean;
  login: (token: string, user: User, shopInfo: ShopInfo | null) => void;
  updateShopInfo: (shopInfo: ShopInfo) => void;
  refreshAuth: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshAuth = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setShopInfo(null);
      setLoading(false);
      return;
    }

    try {
      const data = await apiRequest<{ user: User; shopInfo: ShopInfo | null }>(
        "/api/auth/me",
      );
      setUser(data.user);
      setShopInfo(data.shopInfo);
    } catch {
      clearToken();
      setUser(null);
      setShopInfo(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const login = (token: string, nextUser: User, nextShop: ShopInfo | null) => {
    setToken(token);
    setUser(nextUser);
    setShopInfo(nextShop);
  };

  const updateShopInfo = (nextShop: ShopInfo) => {
    setShopInfo(nextShop);
  };

  const logout = () => {
    clearToken();
    setUser(null);
    setShopInfo(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        shopInfo,
        loading,
        login,
        updateShopInfo,
        refreshAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
