import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaHeart, FaShareAlt, FaStar, FaShoppingCart, FaArrowRight } from "react-icons/fa";
import { catalogProducts, formatPrice } from "./productCatalog";
import { useCart } from "./CartContext";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(() => catalogProducts.find((item) => String(item.id) === String(id)) || catalogProducts[0], [id]);
  const relatedProducts = useMemo(() => catalogProducts.filter((item) => item.id !== product.id).slice(0, 4), [product.id]);
  const similarProducts = useMemo(() => catalogProducts.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3), [product.category, product.id]);
  const features = useMemo(() => {
    if (Array.isArray(product.features) && product.features.length) return product.features;
    return [
      "Naturally sourced and processed with premium quality standards",
      `Ideal for ${product.category?.toLowerCase() || "daily use"} applications`,
      "Packed fresh to preserve aroma, texture and shelf life",
    ];
  }, [product]);
  const customerReviews = useMemo(() => {
    if (Array.isArray(product.customerReviews) && product.customerReviews.length) return product.customerReviews;
    return [
      { name: "Asha R.", text: "Excellent freshness and packaging. The quality feels premium." },
      { name: "Naveen K.", text: "Loved the aroma and fast delivery. This is now my regular choice." },
    ];
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate("/checkout");
  };

  if (!product) return null;

  return (
    <div className="min-h-screen bg-[#f8fbf6] px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-green-100 bg-white p-6 shadow-xl shadow-green-100/60 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="rounded-[24px] border border-green-100 bg-[#f4fbf0] p-5">
              <img src={product.image} alt={product.name} className="mx-auto h-[320px] w-full max-w-[360px] object-contain" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[product.image, product.image, product.image].map((image, index) => (
                <div key={index} className="rounded-2xl border border-green-100 bg-[#f4fbf0] p-3">
                  <img src={image} alt={`${product.name} ${index + 1}`} className="h-24 w-full object-contain" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">{product.category}</span>
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-amber-600">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar key={index} className={index < Math.round(Number(product.rating || 0)) ? "text-amber-500" : "text-gray-300"} />
                ))}
                <span className="ml-1 text-sm font-semibold">{product.rating}</span>
              </div>
              <span className="text-sm text-gray-500">{product.reviews || 120} reviews</span>
            </div>

            <div className="rounded-[20px] border border-green-100 bg-green-50/70 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl font-bold text-green-700">{formatPrice(product.price || 320)}</span>
                <span className="text-sm text-gray-500 line-through">{formatPrice(product.oldPrice || 420)}</span>
                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">{product.discount || "12% OFF"}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-green-700">{product.stockStatus || "In Stock"}</p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Specifications</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Origin", product.origin || "Farm Fresh"],
                  ["Packaging", product.weight || "500 g"],
                  ["Category", product.category],
                  ["Tag", product.tag || "Best Seller"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-gray-100 bg-gray-50 p-3 text-sm">
                    <div className="text-gray-500">{label}</div>
                    <div className="mt-1 font-semibold text-gray-900">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Features</h2>
              <ul className="space-y-2 rounded-[20px] border border-gray-100 bg-gray-50 p-4 text-sm text-gray-700">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-green-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-green-100 bg-green-50/70 p-5 text-sm text-green-700">
              <div className="font-semibold">Available Stock</div>
              <div className="mt-1">{product.stock || 48} units available</div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-gray-200 bg-white p-1">
                <button className="h-10 w-10 rounded-full text-lg font-semibold hover:bg-gray-100" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
                <span className="min-w-[50px] text-center font-semibold">{quantity}</span>
                <button className="h-10 w-10 rounded-full text-lg font-semibold hover:bg-gray-100" onClick={() => setQuantity((q) => q + 1)}>+</button>
              </div>
              <button className="rounded-full bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800" onClick={handleAddToCart}>
                <span className="mr-2 inline-flex"><FaShoppingCart /></span> Add to Cart
              </button>
              <button className="rounded-full border border-green-700 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700">
                <FaHeart /> Wishlist
              </button>
              <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700">
                <FaShareAlt /> Share
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {customerReviews.map((review) => (
                <div key={review.name} className="rounded-[24px] border border-gray-100 bg-gray-50 p-5">
                  <div className="flex items-center gap-2 text-amber-500">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <FaStar key={`${review.name}-${index}`} />
                    ))}
                  </div>
                  <div className="mt-3 font-semibold text-gray-900">{review.name}</div>
                  <p className="mt-2 text-sm text-gray-600">{review.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <div key={item.id} className="rounded-[24px] border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md" onClick={() => navigate(`/product/${item.id}`)}>
                  <img src={item.image} alt={item.name} className="mx-auto h-32 w-full object-contain" />
                  <div className="mt-4">
                    <div className="text-sm font-semibold text-green-700">{item.category}</div>
                    <h3 className="mt-1 text-base font-bold text-gray-900">{item.name}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold text-green-700">{formatPrice(item.price || 320)}</span>
                      <button className="rounded-full bg-green-700 px-3 py-2 text-sm font-semibold text-white" onClick={(event) => { event.stopPropagation(); addToCart(item, 1); navigate("/cart"); }}>
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Frequently Bought Together</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-[24px] border border-gray-100 bg-white p-4 shadow-sm">
                  <img src={item.image} alt={item.name} className="mx-auto h-28 w-full object-contain" />
                  <h3 className="mt-3 text-base font-bold text-gray-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-700 px-4 py-2 text-sm font-semibold text-white" onClick={() => navigate(`/product/${item.id}`)}>
                    View Product <FaArrowRight />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Similar Products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {similarProducts.map((item) => (
                <div key={item.id} className="rounded-[24px] border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md" onClick={() => navigate(`/product/${item.id}`)}>
                  <img src={item.image} alt={item.name} className="mx-auto h-28 w-full object-contain" />
                  <h3 className="mt-3 text-base font-bold text-gray-900">{item.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold text-green-700">{formatPrice(item.price || 320)}</span>
                    <button className="rounded-full bg-green-700 px-3 py-2 text-sm font-semibold text-white" onClick={(event) => { event.stopPropagation(); addToCart(item, 1); navigate("/cart"); }}>
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
