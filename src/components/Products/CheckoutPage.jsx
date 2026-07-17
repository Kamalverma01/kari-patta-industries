import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const shipping = cartItems.length ? 50 : 0;
  const discount = cartItems.length ? 25 : 0;
  const total = cartSubtotal + shipping - discount;
  const itemCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);

  const handlePlaceOrder = () => {
    if (!cartItems.length) {
      navigate("/cart");
      return;
    }

    const orderId = `KP-${Date.now().toString().slice(-6)}`;
    const isSuccess = Math.random() > 0.25;

    if (isSuccess) {
      clearCart();
    }

    navigate("/order-status", {
      state: {
        status: isSuccess ? "success" : "failed",
        orderId,
        total,
        itemCount,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fbf6] px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-green-100 bg-white p-6 shadow-xl shadow-green-100/60 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Shipping Address</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input className="rounded-2xl border border-gray-200 px-4 py-3" placeholder="Full Name" />
                <input className="rounded-2xl border border-gray-200 px-4 py-3" placeholder="Phone Number" />
                <input className="rounded-2xl border border-gray-200 px-4 py-3 md:col-span-2" placeholder="Address Line" />
                <input className="rounded-2xl border border-gray-200 px-4 py-3" placeholder="City" />
                <input className="rounded-2xl border border-gray-200 px-4 py-3" placeholder="Postal Code" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Billing Details</h2>
              <div className="mt-4 rounded-[24px] border border-gray-100 bg-gray-50 p-4 text-sm text-gray-600">
                Billing details will be collected using your existing checkout flow. This page preserves the cart data and order summary locally.
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Payment Method</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {['Cash on Delivery', 'Card', 'UPI'].map((method) => (
                  <label key={method} className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700">
                    <input type="radio" name="payment" defaultChecked={method === 'Cash on Delivery'} /> {method}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[24px] border border-gray-100 bg-gray-50 p-5">
            <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-3 text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-semibold text-green-700">₹{(Number(item.price || 320) * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{cartSubtotal}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-₹{discount}</span></div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button
              className="mt-6 w-full rounded-full bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300"
              onClick={handlePlaceOrder}
              disabled={!cartItems.length}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
