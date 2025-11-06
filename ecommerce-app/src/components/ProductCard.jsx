import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
} from "@mui/material";

export default function ProductCard({ product }) {
  return (
    <Card 
      sx={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4
        }
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{ 
          height: 240,
          objectFit: "contain",
          p: 2,
          bgcolor: "grey.50"
        }}
      />
      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        <Typography 
          gutterBottom 
          variant="subtitle1" 
          component="div" 
          sx={{
            fontWeight: "medium",
            height: "2.4em",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            lineHeight: "1.2em"
          }}
        >
          {product.title}
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ 
            mb: 1,
            textTransform: "capitalize"
          }}
        >
          {product.category}
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: "bold",
            color: "primary.main"
          }}
        >
          ${product.price}
        </Typography>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button 
          size="medium" 
          variant="contained" 
          fullWidth
          sx={{
            textTransform: "none",
            borderRadius: 2
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}