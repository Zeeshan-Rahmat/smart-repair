import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

interface User {
    username: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => boolean;
    signup: (username: string, email: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    // Load user from sessionStorage when app starts
    useEffect(() => {
        const savedUser = sessionStorage.getItem("user");
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    const login = (email: string, password: string) => {
        const storedUser = sessionStorage.getItem("registeredUser");
        if (!storedUser) return false;
        const parsed = JSON.parse(storedUser);
        if (parsed.email === email && parsed.password === password) {
            setUser({ username: parsed.username, email });
            sessionStorage.setItem("user", JSON.stringify({ username: parsed.username, email }));
            return true;
        }
        return false;
    };

    const signup = (username: string, email: string) => {
        sessionStorage.setItem("registeredUser", JSON.stringify({ username, email }));
        setUser({ username, email });
        sessionStorage.setItem("user", JSON.stringify({ username, email }));
        return true;
    };

    const logout = () => {
        setUser(null);
        sessionStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};