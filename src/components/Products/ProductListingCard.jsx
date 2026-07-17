import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShareAlt, FaShoppingCart, FaStar } from "react-icons/fa";
import { useCart } from "./CartContext";
import { formatPrice } from "./productCatalog";
import "./ProductListingCard.css";

const ProductListingCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const stars = useMemo(
    () => Array.from({ length: 5 }, (_, index) => index < Math.round(Number(product.rating || 0))),
    [product.rating]
  );

  const handleAddToCart = (event) => {
    event.stopPropagation();
    addToCart(product, 1);
    navigate("/cart");
  };

  const handleBuyNow = (event) => {
    event.stopPropagation();
    addToCart(product, 1);
    navigate("/checkout");
  };

  const handleShare = async (event) => {
    event.stopPropagation();
    const shareUrl = `${window.location.origin}/product/${product.id}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url: shareUrl });
      } catch {
        // User canceled the native share sheet.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard access may be denied by the browser.
    }
  };

  const toggleWishlist = (event) => {
    event.stopPropagation();
    setWishlisted((current) => !current);
  };

  return (
   <article
  className="product-listing-card group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
  onClick={() => navigate(`/product/${product.id}`)}
>
  {/* Image */}
  <div className="product-listing-card__media relative">
    {product.badge && (
      <span className="absolute left-3 top-3 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white z-10">
        {product.badge}
      </span>
    )}

    {/* Action Buttons */}
    <div className="absolute right-3 top-3 flex flex-col gap-2 z-10">
      <button
        onClick={toggleWishlist}
        className={`flex h-10 w-10 items-center justify-center rounded-full border shadow transition ${
          wishlisted
            ? "border-red-200 bg-red-50 text-red-600"
            : "border-gray-200 bg-white text-gray-600 hover:text-red-600"
        }`}
      >
        {wishlisted ? <FaHeart /> : <FaRegHeart />}
      </button>

      <button
        onClick={handleShare}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow transition hover:text-green-700"
      >
        <FaShareAlt />
      </button>
    </div>

    <img
      src={product.image}
      alt={product.name}
      className="product-listing-card__image"
      loading="lazy"
    />
  </div>

  {/* Content */}
  <div className="p-5 flex flex-col flex-1">

    <span className="text-xs uppercase font-semibold tracking-wider text-green-700">
      {product.category}
    </span>

    <h3 className="mt-2 text-lg font-bold text-gray-900 line-clamp-2">
      {product.name}
    </h3>

    {/* Rating */}
    <div className="mt-3 flex items-center gap-2">
      <div className="flex gap-1">
        {stars.map((fill, i) => (
          <FaStar
            key={i}
            className={fill ? "text-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>

      <span className="text-sm font-semibold">
        {Number(product.rating).toFixed(1)}
      </span>

      <span className="text-sm text-gray-400">
        ({product.reviews})
      </span>
    </div>

    {/* Price */}
    <div className="mt-4">
      <div className="text-2xl font-bold text-green-700">
        {formatPrice(product.price)}
      </div>

      <div className="mt-1 flex items-center gap-2">
        {product.oldPrice && (
          <span className="text-gray-400 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}

        {product.discount && (
          <span className="rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-600">
            {product.discount}
          </span>
        )}
      </div>
    </div>

    {/* Availability */}
    <div className="mt-3">
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
        {product.availability}
      </span>
    </div>

    {/* Description */}
    <p className="mt-4 text-sm leading-6 text-gray-600 line-clamp-3">
      {product.description}
    </p>

    {/* Buttons */}
    <div className="mt-auto pt-5 grid grid-cols-2 gap-3">
      <button
        onClick={handleAddToCart}
        className="flex items-center justify-center gap-2 rounded-lg border border-green-700 py-3 font-semibold text-green-700 transition hover:bg-green-50"
      >
        <FaShoppingCart />
        Add to Cart
      </button>

      <button
        onClick={handleBuyNow}
        className="rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
      >
        Buy Now
      </button>
    </div>
  </div>
</article>
  );
};

export default ProductListingCard;
