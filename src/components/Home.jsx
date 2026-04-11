import React from "react";

import { getProduct } from "../Products";
import '../Home.css'
import ProductsCard from "./ProductsCard";
const Home = () => {
  const products = getProduct();

  return (
    <>
      {/* 🔥 Hero Section */}
      <section className="hero-section text-center text-light d-flex align-items-center">
        <div className="container">
          <h1 className="fw-bold">Welcome to OZ Games</h1>
          <p className="lead">
            Explore the best electronics & gaming hardware at unbeatable prices
          </p>
        </div>
      </section>

      {/* 🛍️ Products Section */}
      <section className="products-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 text-light">Our Products</h2>

          <div className="row g-4">
            {products.map((product) => (
             <ProductsCard product={product} key={product.id}/>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;