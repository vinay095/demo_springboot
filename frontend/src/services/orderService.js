/**
 * orderService.js
 *
 * All order-related API calls are centralised here.
 *
 * CURRENT: simulates network delay with setTimeout wrapped in a Promise.
 *
 * TO SWITCH TO SPRING BOOT:
 *   Replace the mock implementation with a real fetch call, e.g.:
 *
 *   export const placeOrder = (orderData) =>
 *     fetch('/api/orders', {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify(orderData),
 *     }).then(r => r.json());
 *
 *   No changes needed in Checkout.jsx or any other component.
 */

const MOCK_DELAY_MS = 1500;

/**
 * @param {Object} orderData
 * @param {Object} orderData.customer  - { fullName, phone, email, address, city, state, postalCode }
 * @param {string} orderData.paymentMethod - "upi" | "credit" | "debit"
 * @param {Object} orderData.paymentDetails - { upiId } | { cardNumber, cardExpiry, cardCvv, cardHolderName }
 * @param {Array}  orderData.items     - [{ id, name, price, quantity }]
 * @param {number} orderData.grandTotal
 * @returns {Promise<{ orderId: string, message: string }>}
 */
export const placeOrder = async (orderData) => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
  // Mock success response mirroring expected Spring Boot response shape
  return {
    orderId: `MOCK-${Date.now()}`,
    message: "Order placed successfully",
  };
};
