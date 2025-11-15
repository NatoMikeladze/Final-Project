import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import Favorites from "./components/Favorites";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout.jsx";
import { CartProvider } from "./components/CartContext.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
 <React.StrictMode>
  <CartProvider>
   <BrowserRouter>
       <Routes>
      <Route path="/" element={<App />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
       </Routes>
    </BrowserRouter>
  </CartProvider>
  </React.StrictMode>
);