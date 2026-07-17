import React, { useContext, useId } from "react";
import { useParams } from "react-router-dom";
import { items } from "../Context/Data";
import Products from "../Components/Products";
import "./Product_Detail.css";
import DataContext from "../Context/DataContext";

const Product_Detail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(DataContext);
  const product = items.find((pro) => pro.id ===  Number(id));

  const relatedProduct = items.filter(
    (pro) => pro.category.toLowerCase() == product.category.toLowerCase(),
  );
  return (
    <div>
      <div className="container my-5">
        <div className="product-detail-card">
          <div className="image-section">
            <img
              src={product.imgSrc}
              alt={product.title}
              className="product-image"
            />
          </div>
          <div className="info-section">
            <h3 className="info-section">{product.title}</h3>
            <p className="product-description">{product.description}</p>
            <p className="product-price">Rs.{product.price}</p>
            <button
              className="btn add-to-cart"
              onClick={() =>
                addToCart(
                  product.id,
                  product.title,
                  product.price,
                  product.imgSrc,
                )
              }
            >
              🛒 Add To Cart
            </button>
          </div>
        </div>
      </div>
      <h2 className="text-center my-5">Related Products</h2>
      <Products items={relatedProduct} />
    </div>
  );
};

export default Product_Detail;
