// Mock data — will be replaced by GET /api/products from Spring Boot backend

const mockProducts = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 2999,
    description:
      "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and foldable design for travel.",
    stock: 15,
    color: "from-violet-500 to-indigo-600",
    bg: "#6d28d9",
  },
  {
    id: 2,
    name: "Mechanical Gaming Keyboard",
    price: 4499,
    description:
      "TKL mechanical keyboard with RGB backlighting, tactile brown switches, and braided USB-C cable.",
    stock: 8,
    color: "from-rose-500 to-pink-600",
    bg: "#e11d48",
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    price: 12999,
    description:
      "Adjustable lumbar support, breathable mesh back, and 4D armrests for long work sessions.",
    stock: 5,
    color: "from-emerald-500 to-teal-600",
    bg: "#059669",
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 1799,
    description:
      "360-degree surround sound, IPX7 waterproof rating, and 12-hour playtime in a compact form factor.",
    stock: 22,
    color: "from-amber-500 to-orange-600",
    bg: "#d97706",
  },
  {
    id: 5,
    name: "Stainless Steel Water Bottle",
    price: 599,
    description:
      "Double-wall vacuum insulated, keeps drinks cold for 24 hours and hot for 12 hours. BPA-free.",
    stock: 40,
    color: "from-sky-500 to-blue-600",
    bg: "#0284c7",
  },
  {
    id: 6,
    name: "Laptop Stand with USB Hub",
    price: 1299,
    description:
      "Aluminum alloy stand with adjustable height, integrated 4-port USB 3.0 hub, and cable management.",
    stock: 0,
    color: "from-slate-500 to-gray-600",
    bg: "#475569",
  },
];

export default mockProducts;
