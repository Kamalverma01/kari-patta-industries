import { adminModules } from "../config/adminModules";
import AdminModulePage from "./AdminModulePage";

const AdminDashboardPage = () => <AdminModulePage moduleKey={adminModules.dashboard.key} />;

export default AdminDashboardPage;
