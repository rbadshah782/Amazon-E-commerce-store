import React from "react";
import VideoPlayer from "../Components/VideoPlayer";
import Products from "../Components/Products";
import { useParams } from "react-router-dom";
import { Videos, items } from "../Context/Data";

const ProductByCategory = () => {
  const { cat } = useParams();

  console.log("Category:", cat);

  const category = cat?.toLowerCase() || "";

  const videoByCategory = Videos.find(
    (vid) => vid.category?.toLowerCase() === category
  );

  const productsByCategory = items.filter(
    (pro) => pro.category?.toLowerCase() === category
  );

  return (
    <div>
      {videoByCategory && (
        <VideoPlayer src={videoByCategory.url} />
      )}

      <Products items={productsByCategory} />
    </div>
  );
};

export default ProductByCategory;