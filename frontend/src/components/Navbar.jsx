import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/navbar.css";

export default function Navbar() {
	const { totalItems } = useCart();
	const navigate = useNavigate();

	return (
		<nav className="navbar" id="navbar">
		<div className="navbar-inner">
			<Link to="/" className="navbar-logo" id="navbar-logo">
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
				<line x1="3" y1="6" x2="21" y2="6" />
				<path d="M16 10a4 4 0 0 1-8 0" />
			</svg>
			ShopFast
			</Link>
			<div className="navbar-links">
			<button id="navbar-home-btn" className="navbar-btn" onClick={() => navigate("/")}>
				Home
			</button>
			<button
				id="navbar-cart-btn"
				className="navbar-cart-btn"
				onClick={() => navigate("/cart")}
				aria-label={`Cart, ${totalItems} items`}
			>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<circle cx="9" cy="21" r="1" />
				<circle cx="20" cy="21" r="1" />
				<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
				</svg>
				{totalItems > 0 && (
				<span className="cart-badge" id="cart-badge">{totalItems}</span>
				)}
			</button>
			</div>
		</div>
		</nav>
	);
}
