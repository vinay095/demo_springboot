import "../../styles/form.css";
import "../../styles/checkout.css";
import "../../styles/buttons.css";

/**
 * PaymentForm
 * Renders payment method tabs + UPI / card inputs + pay button.
 * Props: form, errors, handleChange, paymentMethod, setPaymentMethod,
 *        grandTotal, loading, onSubmit
 */
export default function PaymentForm({
		form, errors, handleChange, paymentMethod, setPaymentMethod, grandTotal, loading, onSubmit,
	}) {
	const switchMethod = (method) => {
		setPaymentMethod(method);
	};

	return (
		<>
		<div className="payment-methods-selector">
			{[
			{ key: "upi", label: "UPI", icon: (
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<rect x="2" y="4" width="20" height="16" rx="2" />
				<path d="M12 8v8M8 12h8" />
				</svg>
			)},
			{ key: "credit", label: "Credit Card", icon: (
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<rect x="2" y="5" width="20" height="14" rx="2" />
				<line x1="2" y1="10" x2="22" y2="10" />
				</svg>
			)},
			{ key: "debit", label: "Debit Card", icon: (
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<rect x="2" y="5" width="20" height="14" rx="2" />
				<line x1="2" y1="10" x2="22" y2="10" />
				</svg>
			)},
			].map(({ key, label, icon }) => (
			<button
				key={key}
				type="button"
				className={`payment-method-btn ${paymentMethod === key ? "active" : ""}`}
				onClick={() => switchMethod(key)}
			>
				{icon}
				{label}
			</button>
			))}
		</div>

		<form onSubmit={onSubmit} noValidate>
			{paymentMethod === "upi" ? (
			<div className={`form-group ${errors.upiId ? "has-error" : ""}`}>
				<label htmlFor="upiId">UPI ID</label>
				<input type="text" id="upiId" name="upiId" value={form.upiId}
				onChange={handleChange} placeholder="john@okaxis" />
				{errors.upiId && <span className="form-error">{errors.upiId}</span>}
			</div>
			) : (
			<>
				<div className={`form-group ${errors.cardNumber ? "has-error" : ""}`}>
				<label htmlFor="cardNumber">Card Number</label>
				<input type="text" id="cardNumber" name="cardNumber" value={form.cardNumber}
					onChange={handleChange} placeholder="1234 5678 1234 5678" maxLength="16" />
				{errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
				</div>
				<div className="form-row">
				<div className={`form-group ${errors.cardExpiry ? "has-error" : ""}`}>
					<label htmlFor="cardExpiry">Expiry Date (MM/YY)</label>
					<input type="text" id="cardExpiry" name="cardExpiry" value={form.cardExpiry}
					onChange={handleChange} placeholder="12/28" maxLength="4" />
					{errors.cardExpiry && <span className="form-error">{errors.cardExpiry}</span>}
				</div>
				<div className={`form-group ${errors.cardCvv ? "has-error" : ""}`}>
					<label htmlFor="cardCvv">CVV</label>
					<input type="password" id="cardCvv" name="cardCvv" value={form.cardCvv}
					onChange={handleChange} placeholder="123" maxLength="3" />
					{errors.cardCvv && <span className="form-error">{errors.cardCvv}</span>}
				</div>
				</div>
				<div className={`form-group ${errors.cardHolderName ? "has-error" : ""}`}>
				<label htmlFor="cardHolderName">Cardholder Name</label>
				<input type="text" id="cardHolderName" name="cardHolderName"
					value={form.cardHolderName} onChange={handleChange} placeholder="JOHN DOE" />
				{errors.cardHolderName && <span className="form-error">{errors.cardHolderName}</span>}
				</div>
			</>
			)}

			<button
			id="place-order-btn"
			type="submit"
			className={`btn btn-primary full-width place-order-btn ${loading ? "btn-loading" : ""}`}
			disabled={loading}
			>
			{loading ? (
				<><span className="spinner" />Processing Payment...</>
			) : (
				`Pay Rs. ${grandTotal.toLocaleString("en-IN")}`
			)}
			</button>
		</form>
		</>
	);
}
