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

// Entity Types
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

// Customer Types
export interface Customer {
  _id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  createdAt: string;
}

export interface CustomerFormModalProps {
  isOpen: boolean;
  customer?: Customer | null;
  onClose: () => void;
  onSaved: (savedCustomer: Customer) => void;
}

// Other Types
export interface SideBarProps {
  isSideBarOpen: boolean;
  isDesktopView: boolean;
  onOutsideClick: () => void;
}

export interface DashboardSummary {
  totalCustomers: number;
  openJobs: number;
  statusCounts: Record<string, number>;
  revenueTodayMinor: number;
  totalCollectedMinor: number;
  totalOutstandingMinor: number;
}

export interface RecentJob {
  _id: string;
  jobNumber: string;
  customerId: { _id: string; name: string; phone: string } | null;
  deviceCategory: string;
  brand: string;
  modelName: string;
  status: string;
  totalMinor: number;
  balanceMinor: number;
  createdAt: string;
}
