
import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  IconButton,
  Box,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";
import { useCart } from "../components/CartContext";

export default function ProductCard({ product, onToggleFavorite, favorites }) {
  const { addToCart } = useCart(); 
  const navigate = useNavigate();
  const isFavorite = favorites?.includes(product.id);

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{
            height: 280,
            objectFit: "contain",
            bgcolor: "#f8f8f8",
            p: 2,
            cursor: "pointer",
          }}
          onClick={() => navigate(`/product/${product.id}`)} // ღილაკზე დაჭერა
        />

        <IconButton
          onClick={() => onToggleFavorite(product.id)}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: isFavorite ? "red" : "grey.600",
            backgroundColor: "rgba(255,255,255,0.7)",
            "&:hover": { backgroundColor: "#fff" },
          }}
        >
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        <Typography
          gutterBottom
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: "#224F34",
            fontSize: "1rem",
            lineHeight: "1.3em",
            height: "2.6em",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            cursor: "pointer",
          }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.title}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            color: "#224F34",
          }}
        >
          ${product.price}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => addToCart(product)}
          sx={{
            backgroundColor: "#224F34",
            textTransform: "none",
            "&:hover": { backgroundColor: "#1b3d28" },
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}