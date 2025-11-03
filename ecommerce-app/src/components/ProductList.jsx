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
    <>
      <Typography variant="h5" gutterBottom>
        {query ? `Clothing results for "${query}"` : "All Clothing"}
      </Typography>

      <Grid container spacing={3}>
        {filtered.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {!loading && filtered.length === 0 && (
        <Typography color="text.secondary" align="center" mt={4}>
          No products found.
        </Typography>
      )}
    </>
  );
}
