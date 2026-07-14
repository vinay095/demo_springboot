import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import ProductNotFound from "../pages/ProductNotFound";

/**
 * AppRoutes
 *
 * Central route registry for the application.
 *
 * Mirrors the expected Spring Boot API structure:
 *   GET /api/products       -> "/"
 *   GET /api/products/{id}  -> "/product/:id"
 *   POST /api/orders        -> "/checkout"
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<ProductNotFound />} />
    </Routes>
  );
}
