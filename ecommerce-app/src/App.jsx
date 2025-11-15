import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BestSelling from "./components/BestSelling";
import ExclusiveOffer from "./components/ExclusiveOffer";
import FeedbackCorner from "./components/FeedbackCorner";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart"
import Checkout from "./components/Checkout";
import { CartProvider } from "./components/CartContext";
import Footer from "./components/Footer";
import { Container, Box } from "@mui/material";

export default function App() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar />
      <Box id="home-section">
        <HeroSection />
      </Box>
      <ExclusiveOffer />
      <BestSelling />
      <FeedbackCorner />
      <Box id="shop-section">
        <ProductList />
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          px: 3,
          py: 4,
          marginTop: 8,
        }}
      > 
      </Box>
      <Box id="contact-us-section"> 
        <Footer />
      </Box>
    </Box>
  );
}