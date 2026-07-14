import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ToastContainer } from "./components/Toast";
import Navbar from "./components/Navbar";
import AppRoutes from "./router/AppRoutes";
import "./index.css";

/**
 * App — pure provider + layout shell.
 * Route declarations live in src/router/AppRoutes.jsx.
 */
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
        <ToastContainer />
      </BrowserRouter>
    </CartProvider>
  );
}
