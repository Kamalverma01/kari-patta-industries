import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaHome, FaRedoAlt, FaTimesCircle } from "react-icons/fa";

const statusConfig = {
  success: {
    title: "Order Confirmed",
    subtitle: "Your order has been placed successfully.",
    description:
      "We have received your request and started processing it. You will get order updates shortly.",
    icon: FaCheckCircle,
    iconClass: "text-green-600",
    panelClass: "border-green-200 bg-green-50/70",
  },
  failed: {
    title: "Order Failed",
    subtitle: "We could not place your order.",
    description:
      "Something interrupted checkout. Please review your details and try again. Your cart is still available.",
    icon: FaTimesCircle,
    iconClass: "text-rose-600",
    panelClass: "border-rose-200 bg-rose-50/70",
  },
};

const OrderStatusPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const status = state?.status === "success" ? "success" : "failed";
  const config = statusConfig[status];
  const StatusIcon = config.icon;
  const orderId = state?.orderId || "KP-NA";
  const total = Number(state?.total || 0);
  const itemCount = Number(state?.itemCount || 0);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4fbf2] px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <div className={`rounded-[34px] border p-8 shadow-[0_30px_90px_rgba(16,185,129,0.14)] sm:p-10 ${config.panelClass}`}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <div className={`inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold ${config.iconClass}`}>
                <StatusIcon /> {config.subtitle}
              </div>
              <h1 className="mt-5 text-3xl font-black leading-tight text-gray-900 sm:text-4xl">{config.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-700 sm:text-base">{config.description}</p>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-sm md:min-w-[260px]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-500">Order Snapshot</h2>
              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2">
                  <span>Order ID</span>
                  <span className="font-bold text-gray-900">{orderId}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2">
                  <span>Items</span>
                  <span className="font-bold text-gray-900">{itemCount}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Total</span>
                  <span className="font-bold text-gray-900">₹{total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Continue Shopping <FaArrowRight />
            </button>

            <button
              type="button"
              onClick={() => navigate(status === "success" ? "/products" : "/checkout")}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-green-800 hover:shadow-md"
            >
              {status === "success" ? "Explore More" : "Try Checkout Again"} <FaRedoAlt />
            </button>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-green-200 bg-green-100/50 px-5 py-3 text-sm font-semibold text-green-900 transition hover:-translate-y-0.5 hover:bg-green-100 hover:shadow-md sm:col-span-2 lg:col-span-1"
            >
              Back to Home <FaHome />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;