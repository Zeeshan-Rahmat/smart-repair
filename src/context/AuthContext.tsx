import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

interface User {
    username: string;
    email: string;
}

interface ShopInfo {
    username: string;
    email: string;
    shopName: string;
    shopAddress: string;
}
interface RegisteredUser {
    username: string;
    email: string;
    password: string;
    shopName: string;
    shopAddress: string;
}

interface AuthContextType {
    user: User | null;
    shopInfo: ShopInfo | null;
    login: (email: string, password: string, rememberMe: boolean) => boolean;
    signup: (username: string, email: string) => boolean;
    shopInfoAdded: (shopName: string, shopAddress: string) => boolean;
    registerUser: (password: string) => boolean;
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
    const login = (email: string, password: string, rememberMe: boolean) => {
        const storedUser = sessionStorage.getItem("registeredUser");
        if (!storedUser) return false;

        const parsed: RegisteredUser = JSON.parse(storedUser).filter((userInfo: RegisteredUser) => userInfo.email === email);
        if (parsed.email === email && parsed.password === password) {
            const userData = { username: parsed.username, email };
            const shopData: ShopInfo = { username: parsed.username, email: email, shopName: parsed.shopName, shopAddress: parsed.shopAddress };

            setUser(userData);
            setShopInfo(shopData)
            sessionStorage.setItem("user", JSON.stringify(userData));

            // If "remember me" checked → store in cookie for 7 days
            if (rememberMe) setCookie("user", JSON.stringify(userData), 7);

            return true;
        }

        return false;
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

    const registerUser = (password: string) => {
        const getData = localStorage.getItem("shopInfo");

        if (!getData) return false

        const { username, email, shopName, shopAddress }: ShopInfo = JSON.parse(getData);
        const newRegisterUser: RegisteredUser = { username, email, password, shopName, shopAddress }

        const getRegisterData = sessionStorage.getItem("registeredUser");

        if (getRegisterData) {
            const allRegisterUser: RegisteredUser[] = JSON.parse(getRegisterData);

            if (!allRegisterUser.some((register) => register.email === newRegisterUser.email)) {
                allRegisterUser.push(newRegisterUser);
                sessionStorage.setItem("registeredUser", JSON.stringify(allRegisterUser));
            } else {
                return false
            }
        } else {
            sessionStorage.setItem("registeredUser", JSON.stringify([newRegisterUser]));
        }


        localStorage.clear();

        return true;
    };

    // Logout function
    const logout = () => {
        setUser(null);
        sessionStorage.removeItem("user");
        deleteCookie("user");
    };

    return (
        <AuthContext.Provider value={{ user, shopInfo, login, signup, shopInfoAdded, registerUser, logout }}>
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
