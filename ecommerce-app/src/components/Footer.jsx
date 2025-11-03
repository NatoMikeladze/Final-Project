import React from "react";
import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        borderTop: "1px solid #ddd",
        mt: "auto",
        textAlign: "center",
        backgroundColor: "#224F34",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} MY SHOP — All rights reserved
      </Typography>
      <Box sx={{ mt: 1, display: "flex", justifyContent: "center", gap: 2 }}>
        <Link href="#" underline="hover" color="inherit">
          About
        </Link>
        <Link href="#" underline="hover" color="inherit">
          Contact
        </Link>
        <Link href="#" underline="hover" color="inherit">
          Privacy
        </Link>
      </Box>
    </Box>
  );
}