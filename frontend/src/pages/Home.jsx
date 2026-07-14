import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import "../styles/product.css";
import "../styles/layout.css";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <main className="page home-page" id="home-page">
      <div className="home-hero">
        <h1 className="home-title">Discover Products You Love</h1>
        <p className="home-subtitle">
          Browse our curated collection and find exactly what you need.
        </p>
      </div>
      <section className="products-grid" id="products-grid" aria-label="Product listing">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
