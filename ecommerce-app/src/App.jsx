import React from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { Container, Box } from "@mui/material";

export default function App() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          px: 3,
          py: 4,
        }}
      > 
        <ProductList />
      </Box>
      <Footer />
    </Box>
  );
}