import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import { apiRequest, getToken, setToken, clearToken } from "../lib/api";
import type { AuthContextType, ShopInfo, User } from "../types/appTypes";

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

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
