import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Cart from "./Pages/Cart";
import All_Products from "./Components/All_Products";
import Product_Detail from "./Pages/Product_Detail";
import ProductByCategory from "./Pages/ProductByCategory";
import SearchProduct from "./Pages/SearchProduct";
import Trending_Slider from "./Components/Trending_Slider";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<All_Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<Product_Detail/>} />
        <Route path="/product/category/:cat" element={<ProductByCategory />} />
        <Route path="/product/search/:term" element={<SearchProduct />} />
        <Route path="/" element={<All_Products />} />
      </Routes>
      <Trending_Slider />
    </Router>
  );
};

export default App;
