import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Rating,
} from "@mui/material";

const API = "https://fakestoreapi.com/products";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/${id}`).then((res) => {
      setProduct(res.data);
      setLoading(false);
    });
  }, [id]);

  if (loading)
    return (
      <Box textAlign="center" py={8}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box
      sx={{
        maxWidth: 1000,
        mx: "auto",
        display: "flex",
        gap: 5,
        py: 8,
        px: 3,
      }}
    >
      <Box sx={{ flex: 1 }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "100%",
            height: "auto",
            objectFit: "contain",
            background: "#f8f8f8",
            padding: "20px",
          }}
        />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
          {product.title}
        </Typography>
        <Rating value={product.rating.rate} readOnly sx={{ mb: 2 }} />
        <Typography sx={{ color: "grey.700", mb: 2 }}>
          {product.description}
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: "#224F34", fontWeight: "bold", mb: 3 }}
        >
          ${product.price}
        </Typography>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#224F34",
            "&:hover": { bgcolor: "#1b3d28" },
          }}
        >
          Add to Cart
        </Button>
      </Box>
    </Box>
  );
}