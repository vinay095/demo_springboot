import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { toast, toastError } from "../components/Toast";
import ProductNotFound from "./ProductNotFound";
import "../styles/product.css";
import "../styles/buttons.css";
import "../styles/layout.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) {
    return <ProductNotFound />;
  }

  if (!product) {
    return <main className="page"><p style={{ padding: "40px 24px", color: "var(--clr-text-muted)" }}>Loading...</p></main>;
  }

  const handleAddToCart = () => {
    if (product.stock === 0) { toastError("Product is out of stock"); return; }
    addItem(product, quantity);
    toast("Product added to cart");
  };

  const dec = () => setQuantity((q) => Math.max(1, q - 1));
  const inc = () => setQuantity((q) => Math.min(product.stock || 1, q + 1));

  return (
    <main className="page product-details-page" id="product-details-page">
      <button className="back-btn" id="back-btn" onClick={() => navigate(-1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back
      </button>

      <div className="detail-layout">
        <div
          className="detail-image"
          style={{ background: `linear-gradient(135deg, ${product.bg}22, ${product.bg}55), var(--clr-surface)` }}
        >
          <div className="detail-icon" style={{ background: product.bg }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8m-4-4v4" />
            </svg>
          </div>
          {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
        </div>

        <div className="detail-info">
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-price">Rs. {product.price.toLocaleString("en-IN")}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-stock">
            <span className={`stock-indicator ${product.stock === 0 ? "stock-out" : "stock-in"}`}>
              {product.stock === 0 ? "Out of Stock" : `${product.stock} in stock`}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="quantity-selector" id="quantity-selector">
              <span className="quantity-label">Quantity</span>
              <div className="quantity-controls">
                <button id="quantity-dec" className="qty-btn" onClick={dec} disabled={quantity <= 1} aria-label="Decrease quantity">-</button>
                <span className="qty-value" id="qty-value">{quantity}</span>
                <button id="quantity-inc" className="qty-btn" onClick={inc} disabled={quantity >= product.stock} aria-label="Increase quantity">+</button>
              </div>
            </div>
          )}

          <button
            id="add-to-cart-btn"
            className={`btn btn-primary add-cart-btn ${product.stock === 0 ? "btn-disabled" : ""}`}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </main>
  );
}
