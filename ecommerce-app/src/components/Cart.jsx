import React from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Divider,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useCart } from "./CartContext";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <Box textAlign="center" mt={15}>
        <Typography variant="h5" color="text.secondary">
          Your cart is empty.
        </Typography>
        <Button
          variant="contained"
          sx={{ mt: 3, bgcolor: "#224F34" }}
          component={Link}
          to="/"
        >
          Go Shopping
        </Button>
      </Box>
    );

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 12, px: 3 }}>
      <Typography
        variant="h4"
        sx={{
          color: "#224F34",
          fontWeight: 700,
          mb: 4,
          textAlign: "center",
        }}
      >
        Your Cart 🛒
      </Typography>

      {cart.map((item) => (
        <Box key={item.id} sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: 80,
              height: 80,
              objectFit: "contain",
              background: "#f5f5f5",
              borderRadius: "8px",
            }}
          />
          <Box sx={{ flexGrow: 1, ml: 2 }}>
            <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
            <Typography>${item.price}</Typography>
          </Box>

          <TextField
            type="number"
            size="small"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, parseInt(e.target.value, 10))
            }
            sx={{ width: 60, mr: 2 }}
          />

          <IconButton color="error" onClick={() => removeFromCart(item.id)}>
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}

      <Divider sx={{ my: 3 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">Total: ${total.toFixed(2)}</Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="outlined" color="error" onClick={clearCart}>
            Clear Cart
          </Button>
          <Button
            variant="contained"
            sx={{ bgcolor: "#224F34" }}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout →
          </Button>
        </Box>
      </Box>
    </Box>
  );
}