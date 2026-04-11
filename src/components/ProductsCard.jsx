import React from "react";
import { Link } from "react-router-dom";
const ProductsCard = ({product}) => {
  return (
    <div className="col-md-4" key={product.id}>
      <div className="card product-card h-100">
        <img src={product.image} className="card-img-top" alt={product.name} />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>

          <p className="card-text small ">{product.description}</p>

          <h6 className="price mb-3">${product.price}</h6>

          <div className="mt-auto">
            <Link
              to={`/product/${product.id}`}
              className="btn btn-outline-light btn-sm me-2"
            >
              View
            </Link>

            <Link to="#" className="btn signup-btn btn-sm">
              Add to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
