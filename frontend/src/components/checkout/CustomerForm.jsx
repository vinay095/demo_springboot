import "../../styles/form.css";

/**
 * CustomerForm
 * Renders the customer information fields.
 * Props: form, errors, handleChange
 */
export default function CustomerForm({ form, errors, handleChange }) {
	return (
		<>
			<div className="form-row">
				<div className={`form-group ${errors.fullName ? "has-error" : ""}`}>
					<label htmlFor="fullName">Full Name</label>
					<input type="text" id="fullName" name="fullName" value={form.fullName}
						onChange={handleChange} placeholder="John Doe" autoComplete="name" />
					{errors.fullName && <span className="form-error">{errors.fullName}</span>}
				</div>
				<div className={`form-group ${errors.phone ? "has-error" : ""}`}>
					<label htmlFor="phone">Phone Number</label>
					<input type="tel" id="phone" name="phone" value={form.phone}
						onChange={handleChange} placeholder="9876543210" autoComplete="tel" />
					{errors.phone && <span className="form-error">{errors.phone}</span>}
				</div>
			</div>

			<div className="form-group">
				<label htmlFor="email">Email (optional)</label>
				<input type="email" id="email" name="email" value={form.email}
				onChange={handleChange} placeholder="john@example.com" autoComplete="email" />
			</div>

			<div className={`form-group ${errors.address ? "has-error" : ""}`}>
				<label htmlFor="address">Delivery Address</label>
				<input type="text" id="address" name="address" value={form.address}
				onChange={handleChange} placeholder="123 Main Street, Apartment 4B"
				autoComplete="street-address" />
				{errors.address && <span className="form-error">{errors.address}</span>}
			</div>

			<div className="form-row form-row-3">
				<div className="form-group">
					<label htmlFor="city">City</label>
					<input type="text" id="city" name="city" value={form.city}
						onChange={handleChange} placeholder="Mumbai" autoComplete="address-level2" />
				</div>
				<div className="form-group">
					<label htmlFor="state">State</label>
					<input type="text" id="state" name="state" value={form.state}
						onChange={handleChange} placeholder="Maharashtra" autoComplete="address-level1" />
				</div>
				<div className={`form-group ${errors.postalCode ? "has-error" : ""}`}>
					<label htmlFor="postalCode">Postal Code</label>
					<input type="text" id="postalCode" name="postalCode" value={form.postalCode}
						onChange={handleChange} placeholder="400001" autoComplete="postal-code" />
					{errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
				</div>
			</div>
		</>
	);
}
