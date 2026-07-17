import { Navigate, Route, Routes } from "react-router-dom";
import AdminShell from "../components/AdminShell";
import AdminProtectedRoute from "../components/AdminProtectedRoute";
import AdminLoginPage from "../pages/AdminLoginPage";
import AdminDashboardPage from "../pages/AdminDashboardPage";
import AdminModulePage from "../pages/AdminModulePage";
import { adminModuleList } from "../config/adminModules";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="login" element={<AdminLoginPage />} />
      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminShell />}>
          <Route index element={<AdminDashboardPage />} />
          {adminModuleList
            .filter((module) => module.key !== "dashboard")
            .map((module) => (
              <Route key={module.key} path={module.route.replace("/admin/", "")} element={<AdminModulePage moduleKey={module.key} />} />
            ))}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
