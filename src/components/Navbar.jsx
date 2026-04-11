import React from "react";
import "../Navbar.css";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark gradient-navbar px-4">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#">
          Ecommerce Website
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/checkout/">
                Checkout
              </Link>
            </li>
          </ul>
          <div>
            <Link className="btn signup-btn ms-2" to="/auth/">
              Sign Up
            </Link>
            <Link className="btn btn-light ms-3" to="/auth/">
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
