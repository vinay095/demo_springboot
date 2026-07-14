# Frontend Requirements Documentation

# Project Overview

The frontend is a simple e-commerce application built using **React**. Its purpose is to provide a clean interface for browsing products, adding them to a cart, reviewing the cart, and placing an order.

Authentication (Login/Signup) is intentionally **not included** to keep the project focused on learning Spring Boot and REST API integration.

The frontend will communicate with a Spring Boot backend through REST APIs. Initially, the backend may not exist, so mock data can be used during development.

---

DONT USE EM DASHES AND EMOJI ANYWHERE

---

# Pages Overview

The application contains **4 main pages**.
- the home page is the page containing different product cards, product details page contain details about the product...

```
Home
    ↓
Product Details
    ↓
Cart
    ↓
Checkout
```

After a successful checkout, the user is **not redirected to another page**. Instead, a success toast notification is displayed and the user is returned to the Home page.

---

# Routing

```
/
/product/:id
/cart
/checkout
```

---

# Shared Components

These components are reusable across multiple pages.

## Navbar

Present on every page.

Contains:

- Project logo/name
- Home button
- Cart icon
- Cart item count badge


## Product Card

Used on the Home page.

Each product is displayed inside a card.

Initially, products can be placeholders.


Each card displays:

- Product image
- Product name
- Price
- Short description
- View Details button

---

## Toast Notifications

Toast notifications are available globally.

Examples:

```
✅ Product added to cart

❌ Product is out of stock

✅ Order placed successfully

❌ Something went wrong
```

The Toast Container should be mounted once inside App.jsx.

---

# Page 1 — Home

Route

```
/
```

Purpose

Display all available products.

Initially, use placeholder products.

Example:

```
----------------------------------------------

PRODUCT_1

PRODUCT_2

PRODUCT_3

PRODUCT_4

PRODUCT_5

----------------------------------------------
```

Each product is shown as a Product Card.

Clicking a card navigates to

```
/product/:id
```

No purchasing happens directly from the Home page.

---

# Placeholder Product Data

Example:

```
Product_1

Price: ₹1000

Description:
Lorem ipsum dolor sit amet.

Image:
placeholder.png
```

The frontend should assume these values eventually come from

```
GET /api/products
```

---

# Page 2 — Product Details

Route

```
/product/:id
```

Purpose

Display complete information about a single product.

Layout

```
--------------------------------------------

Large Product Image

Product_1

Price

Description

Available Stock

Quantity Selector

[ Add to Cart ]

--------------------------------------------
```

Fields

- Product Image
- Product Name
- Price
- Description
- Available Stock
- Quantity Selector
- Add to Cart button

When "Add to Cart" is clicked

- Product is added to cart
- Success toast appears

Example

```
✅ Product added to cart
```

---

# Cart State

The cart exists only in the frontend.

No backend interaction occurs while browsing.

The cart stores

```
Product ID

Product Name

Price

Quantity
```

Later this information will be sent to the backend during checkout.

---

# Page 3 — Cart

Route

```
/cart
```

Purpose

Allow the user to review selected items before checkout.

Layout

```
--------------------------------------

Shopping Cart

Product_1

Price

Quantity

[ - ] 2 [ + ]

Remove

----------------------------

Product_2

Price

Quantity

Remove

----------------------------

Total

₹3000

[ Proceed to Checkout ]

--------------------------------------
```

Features

- View all selected products
- Increase quantity
- Decrease quantity
- Remove product
- Display total price
- Proceed to Checkout button

If the cart is empty

Display

```
Your cart is empty.
```

---

# Cart Calculations

Display

```
Subtotal

Total Items

Grand Total
```

Example

```
Subtotal

₹3000

Items

3

Grand Total

₹3000
```

Taxes and shipping are ignored.

---

# Page 4 — Checkout

Route

```
/checkout
```

Purpose

Collect customer information before placing the order.

Layout

```
--------------------------------------

Checkout

Order Summary

Product_1

Product_2

Total

₹3000

--------------------------------------

Customer Information

Full Name

Phone Number

Email (optional)

Delivery Address

City

State

Postal Code

--------------------------------------

[ Place Order ]

--------------------------------------
```

---

# Contact Information

Fields

```
Full Name

Phone Number

Email

Address

City

State

Postal Code
```

Validation

Required

- Full Name
- Phone Number
- Address

Optional

- Email

Basic validation

- Required fields cannot be empty
- Phone number should contain only digits
- Postal code should be numeric

---

# Mock Payment

No real payment gateway is implemented.

Clicking

```
Place Order
```

should simulate a successful payment.

Example flow

```
User clicks

Place Order

↓

Loading...

↓

Mock API Delay

↓

Payment Successful

↓

Success Toast

↓

Redirect Home

↓

Cart Cleared
```

This can simply be simulated using

```
setTimeout()
```

for 1–2 seconds.

Later, this will be replaced by

```
POST /api/orders
```

to the Spring Boot backend.

---

# Order Summary

The checkout page should display

```
Product Name

Quantity

Price

Total
```

Example

```
Product_1

₹1000

Qty 2

₹2000

----------------

Grand Total

₹3000
```

---

# Success Flow

After successful payment

Show toast

```
✅ Payment Successful

Your order has been placed.
```

Then

- Clear the cart
- Navigate to Home page

No separate success page is required.

---

# Error Toasts

Possible toast messages

```
❌ Product unavailable

❌ Failed to place order

❌ Network error

❌ Required fields missing

❌ Invalid phone number
```

---

# React State Management

The application should maintain global cart state using React Context.

The context is responsible for

- Storing cart items
- Adding products
- Removing products
- Updating quantities
- Clearing the cart
- Calculating totals

This avoids passing props through multiple components.

---

# Expected Backend Integration

Although the backend is not implemented initially, the frontend should be designed assuming the following APIs will exist.

## Products

```
GET /api/products
```

Returns

- Product list

---

```
GET /api/products/{id}
```

Returns

- Single product details

---

## Orders

```
POST /api/orders
```

Request

```
Customer Information

Ordered Products

Total Price
```

Response

```
Order ID

Success Message
```

The current mock payment implementation should later be replaced with this API call.

---

# User Journey

```
Open Application

↓

Browse Products

↓

Open Product Details

↓

Select Quantity

↓

Add to Cart

↓

View Cart

↓

Review Order

↓

Proceed to Checkout

↓

Fill Contact Information

↓

Click Place Order

↓

Mock Payment Success

↓

Success Toast

↓

Cart Cleared

↓

Return to Home
```

---

# Future Enhancements (Optional)

These features are intentionally excluded from the first version but can be added later:

- User Login / Signup
- Product Search
- Product Categories
- Product Filtering
- Wishlist
- Product Reviews
- Order History
- Payment Gateway Integration
- Admin Dashboard
- Inventory Management
- Product Image Upload
- Pagination
- Dark Mode
- Responsive Mobile Layout Improvements