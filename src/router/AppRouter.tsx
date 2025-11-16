import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/LogIn";
import Signup from "../pages/SignUp";
import ShopDetails from "../pages/ShopDetails";
import LogSignLayout from "../layouts/LogSignLayout";
import ProtectedRoute from "./ProtectedRoute";
import Congrats from "../pages/Congrats";
import SetPassword from "../pages/SetPassword";
import NotFound from "../pages/NotFound";
import { path } from "../constants/path";
import Dashboard from "../pages/Dashboard";
import MainOutlet from "../layouts/MainOutlet";

const AppRouter = () => {
    return (
        <Router>
            <Routes>
                <Route element={<MainOutlet />}>
                    <Route
                        path={path.dashboard}
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                </Route>
                <Route element={<LogSignLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path={path.signup} element={<Signup />} />
                    <Route path={path.login} element={<Login />} />
                    <Route path={path.shopDetails} element={<ShopDetails />} />
                    <Route
                        path={path.setPassword}
                        element={
                            <ProtectedRoute>
                                <SetPassword />
                            </ProtectedRoute>
                        }
                    />
                </Route>
                <Route
                    path={path.congrats}
                    element={
                        <ProtectedRoute>
                            <Congrats />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
};

export default AppRouter;