// Auth Types
export interface AuthResponse {
  message: string;
  token: string;
  user: User;
  shopInfo: ShopInfo | null;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
  shopInfo: ShopInfo | null;
}

export interface AuthContextType {
  user: User | null;
  shopInfo: ShopInfo | null;
  loading: boolean;
  login: (token: string, user: User, shopInfo: ShopInfo | null) => void;
  updateShopInfo: (shopInfo: ShopInfo) => void;
  refreshAuth: () => Promise<void>;
  logout: () => void;
}

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
}

// Shop Types
export interface ShopInfo {
  id: string;
  shopName: string;
  shopAddress: string;
  phone: string;
}
