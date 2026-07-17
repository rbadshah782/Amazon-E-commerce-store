import React, { useContext, useState } from "react";
import { FaShoppingCart, FaAmazon, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import DataContext from "../Context/DataContext";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const { cart } = useContext(DataContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/product/search/${searchTerm.trim()}`);
      setSearchTerm("");
    }
  };

  const categories = ["Mobiles", "Laptops", "Tablets", "Watches"];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-2 sticky-top shadow">
      <div className="container-fluid">

        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <FaAmazon className="text-warning fs-2 me-2" />
          <span className="fs-4 fw-bold">Amazon</span>
        </Link>


        {/* Search */}
        <form
          className="d-flex mx-auto search-container"
          onSubmit={handleSubmit}
        >
          <input
            className="form-control search-input"
            placeholder="Search Products..."
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-warning search-button"
          >
            <FaSearch />
          </button>
        </form>


        {/* Categories */}
        <ul className="navbar-nav mx-auto d-flex flex-row gap-3">
          {categories.map((category) => (
            <li key={category} className="nav-item">
              <Link
                to={`/product/category/${category.toLowerCase()}`}
                className="nav-link category-link"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>


        {/* Cart */}
        <Link
          to="/cart"
          className="btn btn-warning position-relative cart-btn"
        >
          <FaShoppingCart className="fs-4" />

          {cart.length > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cart.length}
              <span className="visually-hidden">
                items in cart
              </span>
            </span>
          )}
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;