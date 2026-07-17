import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FaBell, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { useAdminAuth } from "../context/AdminAuthContext";
import { useAdminData } from "../context/AdminDataContext";

const navItems = [
  { label: "Dashboard", to: "/admin" },
  { label: "Products", to: "/admin/products" },
  { label: "Categories", to: "/admin/categories" },
  { label: "Brands", to: "/admin/brands" },
  { label: "Orders", to: "/admin/orders" },
  { label: "Customers", to: "/admin/customers" },
  { label: "Users", to: "/admin/users" },
  { label: "Coupons", to: "/admin/coupons" },
  { label: "Reviews", to: "/admin/reviews" },
  { label: "Inventory", to: "/admin/inventory" },
  { label: "Payments", to: "/admin/payments" },
  { label: "Shipping", to: "/admin/shipping" },
  { label: "Notifications", to: "/admin/notifications" },
  { label: "Reports", to: "/admin/reports" },
  { label: "Settings", to: "/admin/settings" },
  { label: "Search", to: "/admin/search" },
];

const AdminShell = () => {
  const location = useLocation();
  const { authState, logout, isSuperAdmin } = useAdminAuth();
  const { notifications } = useAdminData();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.14),_transparent_30%),linear-gradient(180deg,#f8fcf7_0%,#f4faf5_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1800px] gap-6 p-4 lg:p-6">
        <aside className="hidden w-72 shrink-0 flex-col rounded-[32px] border border-emerald-100 bg-white/90 p-4 shadow-[0_20px_60px_rgba(16,185,129,0.08)] backdrop-blur xl:flex">
          <div className="rounded-[24px] bg-gradient-to-br from-emerald-700 to-lime-500 p-5 text-white">
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80">Admin Console</div>
            <div className="mt-3 text-2xl font-black leading-tight">Kari Patta Industries</div>
            <div className="mt-2 text-sm text-white/80">{isSuperAdmin ? "Super Admin Access" : "Admin Access"}</div>
          </div>

          <nav className="mt-5 flex-1 space-y-1 overflow-y-auto pr-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                className={({ isActive }) =>
                  `flex items-center rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <header className="rounded-[32px] border border-emerald-100 bg-white/90 px-5 py-4 shadow-[0_20px_60px_rgba(16,185,129,0.08)] backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600">Admin Panel</div>
                <div className="mt-2 text-xl font-black text-slate-900">{location.pathname === "/admin" ? "Dashboard" : navItems.find((item) => item.to === location.pathname)?.label || "Admin Workspace"}</div>
                <div className="mt-1 text-sm text-slate-500">Signed in as {authState?.displayName || "Admin"} · {authState?.email}</div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500">
                  <FaSearch className="text-emerald-700" />
                  <span>Global search</span>
                </label>
                <button type="button" className="relative rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  <FaBell className="inline-block" />
                  <span className="ml-2">{notifications.filter((notification) => !notification.read).length}</span>
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  <FaSignOutAlt /> Sign out
                </button>
              </div>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminShell;
