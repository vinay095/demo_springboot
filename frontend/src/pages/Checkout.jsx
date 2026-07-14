import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast, toastError } from "../components/Toast";
import { placeOrder } from "../services/orderService";
import CustomerForm from "../components/checkout/CustomerForm";
import PaymentForm from "../components/checkout/PaymentForm";
import OrderSummary from "../components/checkout/OrderSummary";
import "../styles/checkout.css";
import "../styles/layout.css";
import "../styles/buttons.css";

const INITIAL_FORM = {
  fullName: "", phone: "", email: "", address: "",
  city: "", state: "", postalCode: "",
  upiId: "", cardNumber: "", cardExpiry: "", cardCvv: "", cardHolderName: "",
};

// validation
function validateForm(form, paymentMethod) {
	const errs = {};

	if (!form.fullName.trim())  errs.fullName  = "Full name is required";
	if (!form.phone.trim())     errs.phone     = "Phone number is required";
	else if (!/^\d+$/.test(form.phone)) errs.phone = "Phone must contain only digits";
	if (!form.address.trim())   errs.address   = "Delivery address is required";
	if (form.postalCode && !/^\d+$/.test(form.postalCode))
		errs.postalCode = "Postal code must be numeric";

	if (paymentMethod === "upi") {
		if (!form.upiId.trim())         errs.upiId = "UPI ID is required";
		else if (!form.upiId.includes("@")) errs.upiId = "Invalid UPI ID format (must contain @)";
	} else {
		if (!form.cardNumber.trim())
		errs.cardNumber = "Card number is required";
		else if (!/^\d{16}$/.test(form.cardNumber.replace(/\s+/g, "")))
		errs.cardNumber = "Card number must be 16 digits";

		if (!form.cardExpiry.trim())
		errs.cardExpiry = "Expiry is required";
		else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(form.cardExpiry))
		errs.cardExpiry = "Invalid format (MM/YY)";

		if (!form.cardCvv.trim())       errs.cardCvv = "CVV is required";
		else if (!/^\d{3,4}$/.test(form.cardCvv)) errs.cardCvv = "CVV must be 3 or 4 digits";

		if (!form.cardHolderName.trim()) errs.cardHolderName = "Cardholder name is required";
	}
	return errs;
}

// ── Page component ────────────────────────────────────────────
export default function Checkout() {
  const { items, grandTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm]                   = useState(INITIAL_FORM);
  const [errors, setErrors]               = useState({});
  const [loading, setLoading]             = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm(form, paymentMethod);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toastError("Required fields missing or invalid");
      return;
    }

    setLoading(true);
    try {
      // Calls orderService.placeOrder — swap setTimeout mock with
      // POST /api/orders when Spring Boot backend is ready.
      await placeOrder({
        customer: {
          fullName: form.fullName, phone: form.phone, email: form.email,
          address: form.address, city: form.city,
          state: form.state, postalCode: form.postalCode,
        },
        paymentMethod,
        paymentDetails: paymentMethod === "upi"
          ? { upiId: form.upiId }
          : { cardNumber: form.cardNumber, cardExpiry: form.cardExpiry,
              cardCvv: form.cardCvv, cardHolderName: form.cardHolderName },
        items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        grandTotal,
      });

      toast("Payment Successful");
      setTimeout(() => {
        clearCart();
        toast("Order placed successfully! Your order has been received.");
        navigate("/");
      }, 1000);
    } catch {
      toastError("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="page" id="checkout-page">
        <h1 className="page-title">Checkout</h1>
        <div className="empty-state">
          <p>Your cart is empty. Add items before checking out.</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Back to Shop
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page checkout-page" id="checkout-page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-layout">
        <div className="checkout-form-col">
          <div className="checkout-card" style={{ marginBottom: "24px" }}>
            <h2 className="checkout-section-title">Customer Information</h2>
            <form id="checkout-form" onSubmit={(e) => e.preventDefault()} noValidate>
              <CustomerForm form={form} errors={errors} handleChange={handleChange} />
            </form>
          </div>

          <div className="checkout-card">
            <h2 className="checkout-section-title">Payment Method</h2>
            <PaymentForm
              form={form}
              errors={errors}
              handleChange={handleChange}
              paymentMethod={paymentMethod}
              setPaymentMethod={handlePaymentMethodChange}
              grandTotal={grandTotal}
              loading={loading}
              onSubmit={handleSubmit}
            />
          </div>
        </div>

        <div className="checkout-summary-col">
          <OrderSummary items={items} grandTotal={grandTotal} />
        </div>
      </div>
    </main>
  );
}
