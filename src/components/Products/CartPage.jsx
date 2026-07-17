import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTrashAlt } from "react-icons/fa";
import { useCart } from "./CartContext";
import ProductListingCard from "./ProductListingCard";
import ProductGrid from "./ProductGrid";
import { catalogProducts } from "./productCatalog";

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();

  const shipping = cartItems.length ? 50 : 0;
  const discount = cartItems.length ? 25 : 0;
  const total = cartSubtotal + shipping - discount;
  const relatedProducts = useMemo(() => {
    const cartIds = new Set(cartItems.map((item) => item.id));

    return catalogProducts.filter((product) => !cartIds.has(product.id)).slice(0, 4);
  }, [cartItems]);

  return (
    <div className="min-h-screen bg-[#f8fbf6] px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-green-100 bg-white p-6 shadow-xl shadow-green-100/60 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="mt-2 text-sm text-gray-500">Review your selected products and proceed to checkout.</p>
          </div>
          <button className="rounded-full border border-green-700 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white" onClick={() => navigate("/products")}>Continue Shopping</button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-green-200 bg-green-50/60 p-8 text-center text-gray-600">Your cart is empty.</div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-4 rounded-[24px] border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
                  <img src={item.image} alt={item.name} className="h-24 w-24 object-contain" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                      </div>
                      <div className="text-lg font-bold text-green-700">₹{item.price || 320}</div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center rounded-full border border-gray-200 p-1">
                        <button className="h-9 w-9 rounded-full hover:bg-gray-100" onClick={() => updateQuantity(item.id, item.quantity - 1)}><FaMinus /></button>
                        <span className="min-w-[40px] text-center font-semibold">{item.quantity}</span>
                        <button className="h-9 w-9 rounded-full hover:bg-gray-100" onClick={() => updateQuantity(item.id, item.quantity + 1)}><FaPlus /></button>
                      </div>
                      <button className="flex items-center gap-2 text-sm font-semibold text-red-600" onClick={() => removeFromCart(item.id)}><FaTrashAlt /> Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="rounded-[24px] border border-gray-100 bg-gray-50 p-5">
            <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{cartSubtotal}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-₹{discount}</span></div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button className="mt-6 w-full rounded-full bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
          </div>
        </div>

        {relatedProducts.length > 0 ? (
          <section className="mt-12">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
              >
                View All <span aria-hidden="true">→</span>
              </button>
            </div>

            <ProductGrid
              products={relatedProducts}
              renderItem={(product) => <ProductListingCard key={`related-${product.id}`} product={product} />}
            />
          </section>
        ) : null}
      </div>
    </div>
  );
};

export default CartPage;
