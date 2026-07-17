import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaLeaf, FaLock, FaSignInAlt, FaUserShield } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useAdminAuth } from "../context/AdminAuthContext";

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAdminAuth();
  const [email, setEmail] = useState("admin@karipatta.com");
  const [password, setPassword] = useState("Admin@123");

  const destination = location.state?.from?.pathname || "/admin";

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password });

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    navigate(destination, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_35%),linear-gradient(180deg,#f5fbf5_0%,#eff8f0_100%)] px-4 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-6 overflow-hidden rounded-[36px] border border-emerald-100 bg-white shadow-[0_20px_80px_rgba(16,185,129,0.12)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="hidden flex-col justify-between bg-[linear-gradient(180deg,#166534_0%,#14532d_100%)] p-10 text-white lg:flex">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><FaLeaf /></div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Admin Access</div>
                  <div className="mt-1 text-2xl font-black">Kari Patta Industries</div>
                </div>
              </div>
              <h1 className="mt-10 max-w-md text-4xl font-black leading-tight">Secure ecommerce operations from one central command surface.</h1>
              <p className="mt-4 max-w-lg text-white/75">Manage products, orders, customers, payments, shipping, and reporting with an isolated admin workspace that customers cannot access.</p>
            </div>
            <div className="grid gap-3 rounded-[28px] border border-white/15 bg-white/5 p-5 text-sm text-white/80">
              <div className="flex items-center gap-2"><FaUserShield /> Super Admin: super@karipatta.com / Super@123</div>
              <div className="flex items-center gap-2"><FaLock /> Admin: admin@karipatta.com / Admin@123</div>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-700 text-white"><FaLeaf /></div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Admin Access</div>
                <div className="text-xl font-black text-slate-900">Kari Patta Industries</div>
              </div>
            </div>

            <div className="mt-8 lg:mt-0">
              <div className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600">Sign in</div>
              <h2 className="mt-2 text-3xl font-black text-slate-900">Admin Login</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">Use an admin or super admin account to open the protected back office.</p>
            </div>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <label className="block space-y-2 text-sm font-semibold text-slate-700">
                <span>Email</span>
                <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100" placeholder="admin@karipatta.com" />
              </label>

              <label className="block space-y-2 text-sm font-semibold text-slate-700">
                <span>Password</span>
                <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100" placeholder="Admin@123" />
              </label>

              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800">
                <FaSignInAlt /> Sign In
              </button>
            </form>

            <div className="mt-6 rounded-[24px] border border-emerald-100 bg-emerald-50/70 p-4 text-sm text-emerald-700">
              Customers remain on the storefront. Admin routes stay behind this login and role gate.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
