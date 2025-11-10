import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

interface User {
    username: string;
    email: string;
}

interface ShopInfo {
    email: string;
    shopName: string;
    shopAddress: string;
}
interface AuthContextType {
    user: User | null;
    shopInfo: ShopInfo | null;
    login: (user: User, shopInfo: ShopInfo, token: string) => boolean;
    signup: (username: string, email: string) => boolean;
    shopInfoAdded: (shopName: string, shopAddress: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Utility functions for cookies
const setCookie = (name: string, value: string, days: number) => {
    const expires = new Date();
    expires.setDate(expires.getDate() + days);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
};

const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
    return null;
};

const deleteCookie = (name: string) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);

    // Load user from sessionStorage or cookie when app starts
    useEffect(() => {
        const sessionUser = sessionStorage.getItem("user");
        const cookieUser = getCookie("user");

        if (sessionUser) {
            setUser(JSON.parse(sessionUser));
        } else if (cookieUser) {
            setUser(JSON.parse(cookieUser));
            sessionStorage.setItem("user", cookieUser); // Sync cookie to session
        }
    }, []);

    // Login function
    const login = (user: User, shopInfo: ShopInfo, token: string) => {
        setUser(user);
        setShopInfo(shopInfo)
        sessionStorage.setItem("user", JSON.stringify(user));
        sessionStorage.setItem("shopInfo", JSON.stringify(shopInfo));
        setCookie("token", JSON.stringify(token), 1)

        return true;
    };

    // Signup function
    const signup = (username: string, email: string) => {
        setUser({ username, email });
        sessionStorage.setItem("user", JSON.stringify({ username, email }));
        return true;
    };

    const shopInfoAdded = (shopName: string, shopAddress: string) => {
        const getData = sessionStorage.getItem("user");

        if (!getData) return false

        const { username, email }: User = JSON.parse(getData);
        const shopInfo = { username, email, shopName, shopAddress }

        setShopInfo(shopInfo)
        localStorage.setItem("shopInfo", JSON.stringify(shopInfo));

        return true;
    };

    const logout = () => {
        setUser(null);
        setShopInfo(null);
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("shopInfo");
        deleteCookie("user");
    };

    return (
        <AuthContext.Provider value={{ user, shopInfo, login, signup, shopInfoAdded, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error("useAuth must be used within an AuthProvider");
    return context;
};
