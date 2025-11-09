import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/LogIn";
import Signup from "../pages/SignUp";
import ShopDetails from "../pages/ShopDetails";
import LogSignLayout from "../layouts/LogSignLayout";
import ProtectedRoute from "./ProtectedRoute";
import Congrats from "../pages/Congrats";
import SetPassword from "../pages/SetPassword";
import NotFound from "../pages/NotFound";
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
                    <Route
                        path="/set_password"
                        element={<ProtectedRoute>
                            <SetPassword />
                        </ProtectedRoute>}
                    />
                </Route>
                <Route
                    path="/congrats"
                    element={<ProtectedRoute>
                        <Congrats />
                    </ProtectedRoute>}
                />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
};

export default AppRouter;