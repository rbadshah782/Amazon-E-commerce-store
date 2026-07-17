import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import ShopByCategory from "./ShopByCategory";
import DataContext from "../Context/DataContext";
import { ToastContainer, toast, Bounce } from "react-toastify";

const Products = ({ items }) => {
  const { addToCart } = useContext(DataContext);
  const { pathname } = useLocation();

  return (
    <>
      <ToastContainer />
      {pathname == "/" && <ShopByCategory />}

      <div className="container my-5">
        <div className="row d-flex justify-content-center">
          {items.map((product) => (
            <div
              key={product.id}
              className="col-lg-4 col-md-6 my-3 d-flex justify-content-center align-items-center"
            >
              <div
                className="card product-card text-center"
                style={{ width: "18rem" }}
              >
                <Link
                  to={`/product/${product.id}`}
                  className="image-container"
                >
                  <img src={product.imgSrc} alt="" className="card-img-top" />
                </Link>
                <div className="card-body text-center">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="product-price">Rs.{product.price}</p>
                  <div className="button-container">
                    <button
                      onClick={() =>
                        addToCart(
                          product.id,
                          product.title,
                          product.price,
                          product.imgSrc,
                        )
                      }
                      className="btn add-to-cart"
                    >
                      🛒 Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
