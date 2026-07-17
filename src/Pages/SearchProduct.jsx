import React from "react";
import { useParams } from "react-router-dom";
import { items } from "../Context/Data";
import Products from "../Components/Products";

const SearchProduct = () => {
  const { term } = useParams();

  const searchTerm = term?.toLowerCase() || "";

  const searchedProducts = items.filter((pro) =>
    pro.title.toLowerCase().includes(searchTerm)
  );

  return (
    <div>
      <Products items={searchedProducts} />
    </div>
  );
};

export default SearchProduct;