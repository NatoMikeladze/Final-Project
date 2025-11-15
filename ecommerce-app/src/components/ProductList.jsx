import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import { Grid, Typography, CircularProgress, Box } from "@mui/material";

const API = "https://fakestoreapi.com/products";


export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(
    new URLSearchParams(window.location.search).get("q") || ""
  );

  const [favorites, setFavorites] = useState(
  JSON.parse(localStorage.getItem("favorites")) || []
);

const toggleFavorite = (id) => {
  const updated =
    favorites.includes(id)
      ? favorites.filter((f) => f !== id)
      : [...favorites, id];
  setFavorites(updated);
  localStorage.setItem("favorites", JSON.stringify(updated));
};

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    axios
      .get(API)
      .then((res) => {
        if (!cancel) setProducts(res.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => !cancel && setLoading(false));

    const onSearch = () =>
      setQuery(new URLSearchParams(window.location.search).get("q") || "");
    window.addEventListener("search-changed", onSearch);
    return () => {
      cancel = true;
      window.removeEventListener("search-changed", onSearch);
    };
  }, []);

  const filtered = products.filter((p) => {
    const isClothing = p.category === "men's clothing" || p.category === "women's clothing";
    if (!isClothing) return false;
    
    // გამოვრიცხოთ ჩანთები სათაურის მიხედვით
    const isBag = p.title.toLowerCase().includes('bag') || 
                 p.title.toLowerCase().includes('backpack') ||
                 p.description.toLowerCase().includes('bag');
    if (isBag) return false;
    
    return query
      ? p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      : true;
  });

  if (loading)
    return (
      <Box textAlign="center" py={8}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" textAlign="center">
        Error loading products: {error}
      </Typography>
    );

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 } }}>
      <Typography 
        variant="h5" 
        gutterBottom 
        sx={{ 
          textAlign: "center",
          mb: 4,
          fontWeight: "medium",
          borderBottom: "2px solid #eee",
          pb: 2
        }}
      >
        {query ? `Clothing results for "${query}"` : "All Clothing"}
      </Typography>

      <Grid
        container 
        spacing={{ xs: 2, sm: 3 }} 
        columns={{ xs: 1, sm: 8, md: 12, lg: 12 }}
        sx={{ mb: 4 }}
      >
        {filtered.map((product) => (
          <Grid key={product.id} xs={12} sm={6} md={4} lg={3}>
            
            <ProductCard product={product}
             onToggleFavorite={toggleFavorite}
             favorites={favorites}  
            />
          </Grid>
        ))}
      </Grid>

      {!loading && filtered.length === 0 && (
        <Typography 
          color="text.secondary" 
          align="center" 
          sx={{
            mt: 4,
            p: 3,
            bgcolor: "grey.50",
            borderRadius: 1
          }}
        >
          No products found.
        </Typography>
      )}
    </Box>
  );
}
