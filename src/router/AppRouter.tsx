import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/LogIn";
import Signup from "../pages/SignUp";
import ShopDetails from "../pages/ShopDetails";
import LogSignLayout from "../layouts/LogSignLayout";
// import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
    return (
        <Router>
            <Routes>
                {/* <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                /> */}
                <Route element={<LogSignLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/shop_details" element={<ShopDetails />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRouter;