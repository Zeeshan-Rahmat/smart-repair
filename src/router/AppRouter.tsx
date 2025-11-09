import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/LogIn";
import Signup from "../pages/SignUp";
import ShopDetails from "../pages/ShopDetails";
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
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/shop_details" element={<ShopDetails />} />
            </Routes>
        </Router>
    );
};

export default AppRouter;