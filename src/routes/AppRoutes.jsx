import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout  from "../layouts/dashboard/DashboardLayout";

import ProtectedRoute from "./ProtectedRoute";
import { EmsLoader } from "../components";

const Login = lazy(() => import("../pages/Login"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Departments = lazy(() => import("../pages/Departments"));
const Roles        = lazy(() => import("../pages/Role"));
const Employees        = lazy(() => import("../pages/Employees"));

const ProtectedPage = ({ children }) => (
  <ProtectedRoute>
    <DashboardLayout>{children}</DashboardLayout>
  </ProtectedRoute>
);
const AppRoutes = () => (
  <Suspense fallback={<EmsLoader />}>
    <Routes>
      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedPage>
            <Dashboard />
          </ProtectedPage>
        }
      />
      <Route
        path="/departments"
        element={
          <ProtectedPage>
            <Departments />
          </ProtectedPage>
        }
      />

      <Route
        path="/roles"
        element={
          <ProtectedPage>
            <Roles />
          </ProtectedPage>
        }
      />
       <Route
        path="/employees"
        element={
          <ProtectedPage>
            <Employees />
          </ProtectedPage>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;