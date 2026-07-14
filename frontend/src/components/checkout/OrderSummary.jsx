import "../../styles/checkout.css";
import "../../styles/cart.css";

/**
 * OrderSummary
 * Renders the sticky right-column order list + grand total.
 * Props: items, grandTotal
 */
export default function OrderSummary({ items, grandTotal }) {
	return (
		<div className="checkout-card">
		<h2 className="checkout-section-title">Order Summary</h2>
		<div className="order-items" id="order-items">
			{items.map((item) => (
			<div className="order-item" key={item.id}>
				<div className="order-item-left">
				<p className="order-item-name">{item.name}</p>
				<p className="order-item-qty">Qty {item.quantity}</p>
				</div>
				<p className="order-item-price">
				Rs. {(item.price * item.quantity).toLocaleString("en-IN")}
				</p>
			</div>
			))}
		</div>
		<div className="summary-divider" />
		<div className="summary-row summary-grand" style={{ marginTop: "12px" }}>
			<span>Grand Total</span>
			<span id="checkout-grand-total">
			Rs. {grandTotal.toLocaleString("en-IN")}
			</span>
		</div>
		</div>
	);
}
