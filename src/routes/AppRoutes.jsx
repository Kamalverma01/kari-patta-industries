import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "../components/pages/Home/Home";
import About from "../components/About/About";
import ProductListingPage from "../components/Products/ProductListingPage";
import ProductPage from "../components/Products/ProductPage";
import CartPage from "../components/Products/CartPage";
import CheckoutPage from "../components/Products/CheckoutPage";
import OrderStatusPage from "../components/Products/OrderStatusPage";
import Manufacturing from "../components/Manufacturing/Manufacturing";
import Quality from "../components/Quality/Quality";
import Contact from "../components/Contact/Contact";
import Navbar from "../components/Navbar/Navbar";
import { CartProvider } from "../components/Products/CartContext";
import AdminRoutes from "../admin/routes/AdminRoutes";

const AppRoutes = () => {
  const location = useLocation();
  const hideNavbarRoutes = ["/cart", "/checkout", "/order-status"];
  const isAdminRoute = location.pathname.startsWith("/admin");
  const showNavbar = !hideNavbarRoutes.includes(location.pathname) && !isAdminRoute;

  return (
    <CartProvider>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/manufacturing" element={<Manufacturing />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-status" element={<OrderStatusPage />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
};

export default AppRoutes;
