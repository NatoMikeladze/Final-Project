import React from "react";
import { Box, Button, Typography } from "@mui/material";
import heroImage from "../assets/Mask group.png"; // ჩასვი შენი ფოტო აქ

export default function HeroSection() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "#c6e5c6", // ფიგმის ფონის ფერი
        px: { xs: 2, sm: 4, md: 10 },
        py: { xs: 6, md: 10 },
        flexWrap: "wrap",
      }}
    >
      {/* მარცხენა ტექსტის ნაწილი */}
      <Box
        sx={{
          flex: "1 1 400px",
          maxWidth: 550,
          pr: { xs: 0, md: 5 },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: 2,
            lineHeight: 1.2,
            color: "#1a3b1a",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" },
          }}
        >
          Discover And <br /> Find Your <br /> Own Fashion
        </Typography>

        <Typography
          sx={{
            mb: 3,
            color: "#1a3b1a",
            opacity: 0.85,
            fontSize: { xs: "0.9rem", sm: "1rem" },
          }}
        >
          Explore our created collection of stylish clothing and accessories
          tailored to your unique taste.
        </Typography>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#1a3b1a",
            color: "white",
            px: { xs: 3, sm: 4 },
            py: 1.5,
            borderRadius: "6px",
            fontSize: { xs: "0.8rem", sm: "0.9rem" },
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
            "&:hover": { bgcolor: "#2b5c2b" },
          }}
        >
          EXPLORE NOW
        </Button>
      </Box>

      {/* მარჯვენა ფოტო */}
      <Box
        sx={{
          flex: "1 1 400px",
          display: "flex",
          justifyContent: "center",
          mt: { xs: 5, md: 0 },
        }}
      >
        <Box
          component="img"
          src={heroImage}
          alt="Fashion model"
          sx={{
            width: { xs: "250px", sm: "300px", md: "380px", lg: "420px" },
            borderRadius: "90px 30px",
            boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
          }}
        />
      </Box>
    </Box>
  );
}