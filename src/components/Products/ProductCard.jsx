import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaExchangeAlt,
  FaHeart,
  FaShareAlt,
  FaShoppingCart,
  FaStar,
  FaEye,
} from "react-icons/fa";
import { useCart } from "./CartContext";
import "./ProductCard.css";

const ProductCard = ({ product, onViewDetails }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const ratingValue = Number(product.rating || 0);
  const reviewCount = product.reviews || 120;
  const badgeText = product.tag || "Trending";
  const stars = Array.from({ length: 5 }, (_, index) => index < Math.round(ratingValue));

  const weightValue = Number(String(product.weight || "").replace(/[^0-9.]/g, ""));
  const currentPrice = product.price || `₹${weightValue ? Math.round(weightValue * 8) : 250}`;
  const oldPrice = product.oldPrice || `₹${weightValue ? Math.round(weightValue * 10) : 320}`;
  const discount = product.discount || "12% OFF";
  const stockStatus = product.stockStatus || "In Stock";

  const handleViewDetails = (event) => {
    event?.stopPropagation();
    if (typeof onViewDetails === "function") {
      onViewDetails(product);
    }
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (event) => {
    event?.stopPropagation();
    addToCart(product, 1);
    navigate("/cart");
  };

  const handleBuyNow = (event) => {
    event?.stopPropagation();
    addToCart(product, 1);
    navigate("/checkout");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.01 }}
      className="product-card group"
      onClick={handleViewDetails}
    >
      <div className="product-media">
        <span className="product-badge">{badgeText}</span>
        <motion.img
          src={product.image}
          alt={product.name}
          whileHover={{ scale: 1.06, rotate: 2 }}
          transition={{ duration: 0.4 }}
          loading="lazy"
          onClick={handleViewDetails}
        />
        <button className="product-add-btn" type="button" onClick={handleViewDetails} aria-label={`View ${product.name} details`}>
          <FaShoppingCart />
        </button>
      </div>

      <div className="product-content">
        <div className="product-rating-row">
          <span className="product-category-pill">{product.category}</span>
          <div className="product-rating">
            <div className="product-stars" aria-label={`Rated ${ratingValue} out of 5`}>
              {stars.map((isFilled, index) => (
                <FaStar key={`${product.id}-star-${index}`} className={isFilled ? "filled" : ""} />
              ))}
            </div>
            <span className="product-review-count">({reviewCount})</span>
          </div>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-stock-row">
          <span className="product-stock">{stockStatus}</span>
          <span className="product-origin">{product.origin}</span>
        </div>

        <div className="product-price-row">
          <div className="product-price-group">
            <span className="product-price">{currentPrice}</span>
            <span className="product-old-price">{oldPrice}</span>
          </div>
          <span className="product-discount">{discount}</span>
        </div>

        <div className="product-action-row">
          <button className="product-action-btn secondary" type="button" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button className="product-action-btn primary" type="button" onClick={handleBuyNow}>
            <FaShoppingCart /> Buy Now
          </button>
        </div>

        <div className="product-icon-row" aria-label="Quick actions">
          <button className="product-icon-btn" type="button" title="Wishlist">
            <FaHeart />
          </button>
          <button className="product-icon-btn" type="button" title="Compare">
            <FaExchangeAlt />
          </button>
          <button className="product-icon-btn" type="button" title="Share">
            <FaShareAlt />
          </button>
        </div>
      </div>

      <span className="product-hover-line" />
    </motion.div>
  );
};

export default ProductCard;