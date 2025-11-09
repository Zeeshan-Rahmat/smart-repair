import type { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const { shopInfo } = useAuth();
    return shopInfo ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
