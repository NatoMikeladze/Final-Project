import React from "react";
import {
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import product1 from "../assets/images/product1.png";
import longdress from "../assets/images/longdress.png";
import product3 from "../assets/images/product3.png";

export default function BestSelling() {
  // დროებით სტატიკური მონაცემები (შეგიძლია API-დან წამოიღო)
  const products = [
    {
      id: 1,
      title: "Cotton Oversized Fit Shirt",
      price: "$38.96",
      rating: "5.0★",
      image: product1,
    },
    {
      id: 2,
      title: "LITZO Western Dresses",
      price: "$39.99",
      rating: "5.0★",
      image: longdress,
    },
    {
      id: 3,
      title: "Leiyu Fashion Co-Ord Set",
      price: "$18.69",
      rating: "5.0★",
      image: product3,
    },
  ];

  return (
    <Box
      sx={{
        textAlign: "center",
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 8 },
        bgcolor: "#fff",
      }}
    >
      {/* Section title */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: "#224F34",
          fontFamily: "'Playfair Display', serif",
          mb: 1,
        }}
      >
        Best Selling
      </Typography>

      <Typography
        sx={{
          color: "#555",
          mb: 5,
          fontSize: "0.95rem",
        }}
      >
        Get in on the trend with our created selection of best-selling styles
      </Typography>

      {/* Products Grid */}
      <Grid container spacing={4} justifyContent="center">
        {products.map((p) => (
          <Grid key={p.id} xs={12} sm={6} md={4} lg={3}>
            <Card
              sx={{
                boxShadow: "none",
                border: "1px solid #eee",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="350"
                image={p.image}
                alt={p.title}
                sx={{
                  objectFit: "cover",
                  borderRadius: "0px",
                }}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 500,
                    color: "#224F34",
                    mb: 0.5,
                  }}
                >
                  {p.title}
                </Typography>
                <Typography variant="body1" sx={{ color: "#333" }}>
                  {p.price} <span style={{ color: "#777" }}>{p.rating}</span>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Button */}
      <Button
        variant="outlined"
        sx={{
          mt: 6,
          px: 5,
          py: 1,
          color: "#224F34",
          borderColor: "#224F34",
          borderRadius: "6px",
          fontWeight: 500,
          "&:hover": {
            bgcolor: "#224F34",
            color: "#fff",
            borderColor: "#224F34",
          },
        }}
      >
        See More →
      </Button>
    </Box>
  );
}

