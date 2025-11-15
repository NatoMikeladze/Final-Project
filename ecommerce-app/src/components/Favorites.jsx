import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import axios from "axios";
import ProductCard from "./ProductCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (favorites.length > 0) {
      Promise.all(
        favorites.map((id) =>
          axios.get(`https://fakestoreapi.com/products/${id}`)
        )
      ).then((res) => setProducts(res.map((r) => r.data)));
    }
  }, [favorites]);

  return (
    <Box sx={{ mt: 12, px: { xs: 2, md: 6 } }}>
      <Typography
        variant="h4"
        sx={{
          color: "#224F34",
          fontWeight: 700,
          mb: 4,
          textAlign: "center",
        }}
      >
        My Favorites 💚
      </Typography>

      {favorites.length === 0 ? (
        <Typography align="center" color="text.secondary">
          You haven't added any favorites yet.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <ProductCard
                product={product}
                favorites={favorites}
                onToggleFavorite={(id) => {
                  const updated = favorites.includes(id)
                    ? favorites.filter((f) => f !== id)
                    : [...favorites, id];
                  setFavorites(updated);
                  localStorage.setItem("favorites", JSON.stringify(updated));
                }}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
