import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/LogIn";
import Signup from "../pages/auth/SignUp";
import LogSignLayout from "../layouts/LogSignLayout";
import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import { path } from "../constants/path";
import Dashboard from "../pages/admin/Dashboard";
import MainOutlet from "../layouts/MainOutlet";
import Profile from "../pages/admin/Profile";
import EditProfile from "../pages/admin/EditProfile";
import Customers from "../pages/admin/Customers";
import RepairJobs from "../pages/admin/RepairJobs";
import RepairJobDetail from "../pages/admin/RepairJobDetail";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route element={<MainOutlet />}>
          {/* Dashboard Route */}
          <Route
            path={path.dashboard}
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Profile Routes */}
          <Route
            path={path.profile}
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path={path.editProfile}
            element={
              <ProtectedRoute>
                <EditProfile />
              </ProtectedRoute>
            }
          />

          {/* Customer Route */}
          <Route
            path={path.customers}
            element={
              <ProtectedRoute>
                <Customers />
              </ProtectedRoute>
            }
          />

          {/* Repair Jobs Routes */}
          <Route
            path={path.repairJobs}
            element={
              <ProtectedRoute>
                <RepairJobs />
              </ProtectedRoute>
            }
          />
          <Route
            path={path.repairJobDetail}
            element={
              <ProtectedRoute>
                <RepairJobDetail />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route element={<LogSignLayout />}>
          <Route path="/" element={<Login />} />
          <Route path={path.signup} element={<Signup />} />
          <Route path={path.login} element={<Login />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
