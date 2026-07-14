import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";
import "../styles/layout.css";
import "../styles/buttons.css";
import "../styles/product.css";

export default function Cart() {
  const { items, removeItem, updateQuantity, totalItems, grandTotal } =
    useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main className="page" id="cart-page">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="empty-state" id="cart-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <p>Your cart is empty.</p>
          <button
            className="btn btn-primary"
            id="shop-now-btn"
            onClick={() => navigate("/")}
          >
            Shop Now
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page cart-page" id="cart-page">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items" id="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
              <div
                className="cart-item-thumb"
                style={{ background: `${item.bg}33` }}
              >
                <div className="cart-thumb-dot" style={{ background: item.bg }} />
              </div>
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-unit">
                  Rs. {item.price.toLocaleString("en-IN")} each
                </p>
              </div>
              <div className="cart-item-controls">
                <div className="quantity-controls">
                  <button
                    id={`cart-dec-${item.id}`}
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    aria-label="Decrease"
                  >
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    id={`cart-inc-${item.id}`}
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-subtotal">
                  Rs. {(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
              <button
                id={`remove-item-${item.id}`}
                className="remove-btn"
                onClick={() => removeItem(item.id)}
                aria-label="Remove item"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary" id="cart-summary">
          <h2 className="summary-heading">Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <span id="summary-total-items">{totalItems}</span>
          </div>
          <div className="summary-row">
            <span>Subtotal</span>
            <span id="summary-subtotal">
              Rs. {grandTotal.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-grand">
            <span>Grand Total</span>
            <span id="summary-grand-total">
              Rs. {grandTotal.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="summary-note">Taxes and shipping included</p>
          <button
            id="proceed-checkout-btn"
            className="btn btn-primary full-width"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
          <button
            id="continue-shopping-btn"
            className="btn btn-ghost full-width"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </main>
  );
}
