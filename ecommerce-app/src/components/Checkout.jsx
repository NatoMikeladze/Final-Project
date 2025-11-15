import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
} from "@mui/material";
import { useCart } from "./CartContext";

export default function Checkout() {
  const { total, cart, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", address: "", card: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.card) return alert("Fill all fields!");
    clearCart();
    setSubmitted(true);
  };

  if (submitted)
    return (
      <Box textAlign="center" mt={12}>
        <Typography variant="h4" color="#224F34" mb={2}>
          Thank you for your order! 💚
        </Typography>
        <Typography>Your total payment was ${total.toFixed(2)}</Typography>
      </Box>
    );

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 12, px: 3 }}>
      <Typography
        variant="h4"
        sx={{
          color: "#224F34",
          fontWeight: 700,
          mb: 4,
          textAlign: "center",
        }}
      >
        Checkout
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Full Name"
          fullWidth
          sx={{ mb: 3 }}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          label="Address"
          fullWidth
          sx={{ mb: 3 }}
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <TextField
          label="Card Number"
          fullWidth
          sx={{ mb: 3 }}
          value={form.card}
          onChange={(e) => setForm({ ...form, card: e.target.value })}
        />
        <Divider sx={{ my: 3 }} />
        <Typography variant="h6" sx={{ mb: 2 }}>
          Total: ${total.toFixed(2)}
        </Typography>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ bgcolor: "#224F34", py: 1.2, fontWeight: 600 }}
        >
          Confirm Order
        </Button>
      </form>
    </Box>
  );
}