import { useNavigate } from "react-router-dom";
import "../styles/product.css";
import "../styles/buttons.css";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <article
      className="product-card"
      id={`product-card-${product.id}`}
      onClick={() => navigate(`/product/${product.id}`)}
    >
		<div
			className="product-card-image"
			style={{ background: `linear-gradient(135deg, ${product.bg}22, ${product.bg}44)` }}
		>
			<div className="product-card-icon" style={{ background: product.bg }}>
			<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
				<rect x="2" y="3" width="20" height="14" rx="2" />
				<path d="M8 21h8m-4-4v4" />
			</svg>
			</div>
			{product.stock === 0 && (
			<span className="out-of-stock-badge">Out of Stock</span>
			)}
		</div>
		<div className="product-card-body">
			<h3 className="product-card-name">{product.name}</h3>
			<p className="product-card-desc">{product.description}</p>
			<div className="product-card-footer">
				<span className="product-card-price">
					Rs. {product.price.toLocaleString("en-IN")}
				</span>
				<button
					id={`view-details-btn-${product.id}`}
					className="btn btn-outline"
					onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
				>
					View Details
				</button>
			</div>
      </div>
    </article>
  );
}
