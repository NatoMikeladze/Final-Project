import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Grid, Paper } from "@mui/material";
import offerImage from "../assets/images/offer-model.png"; // შენი სურათი ჩასვი აქ

export default function ExclusiveOffer() {
  // 👉 დასასრულის თარიღი (შეიცვალე სურვილისამებრ)
  const offerDeadline = new Date();
  offerDeadline.setDate(offerDeadline.getDate() + 7); // 7 დღიანი countdown

  const calculateTimeLeft = () => {
    const difference = offerDeadline - new Date();
    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "#C6E5C6",
        px: { xs: 2, md: 8 },
        py: { xs: 6, md: 8 },
        flexWrap: "wrap",
        borderRadius: "8px",
      }}
    >
      {/* მარცხენა სურათი */}
      <Box
        sx={{
          flex: "1 1 300px",
          display: "flex",
          justifyContent: "center",
          border: "1px solid #2ab162ff",
          borderRadius: "8px",
          marginRight: { md: 4 },
          mb: { xs: 4, md: 0 },
        }}
      >
        <Box
          component="img"
          src={offerImage}
          alt="Exclusive offer model"
          sx={{
            width: { xs: "250px", sm: "280px", md: "340px" },
            borderRadius: "8px",
            objectFit: "contain",
          }}
        />
      </Box>

      {/* მარჯვენა ტექსტი */}
      <Box sx={{ flex: "1 1 400px", textAlign: { xs: "center", md: "left" } }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: "'Playfair Display', serif",
            color: "#224F34",
            fontWeight: 700,
            mb: 1,
          }}
        >
          Exclusive Offer
        </Typography>

        <Typography
          sx={{
            color: "#333",
            mb: 4,
            fontSize: "0.95rem",
            maxWidth: "400px",
            mx: { xs: "auto", md: 0 },
          }}
        >
          Unlock the ultimate style upgrade with our exclusive offer — savings
          of up to 40% off on our latest new arrivals!
        </Typography>

        {/* Countdown ტაიმერი */}
        {timeLeft ? (
          <Grid
            container
            spacing={2}
            justifyContent={{ xs: "center", md: "flex-start" }}
            mb={4}
          >
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Min", value: timeLeft.minutes },
              { label: "Sec", value: timeLeft.seconds },
            ].map((item, i) => (
              <Grid item key={i}>
                <Paper
                  elevation={0}
                  sx={{
                    width: 80,
                    height: 80,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    border: "1px solid #224F34",
                    borderRadius: "8px",
                    bgcolor: "white",
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#224F34" }}
                  >
                    {String(item.value).padStart(2, "0")}
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "#333" }}>
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography
            sx={{
              color: "#C00",
              mb: 4,
              fontWeight: 600,
              fontSize: "1.1rem",
            }}
          >
            Offer Expired!
          </Typography>
        )}

        {/* CTA ღილაკი */}
        <Button
          variant="contained"
          sx={{
            bgcolor: "#224F34",
            color: "#fff",
            px: 4,
            py: 1.2,
            fontWeight: 600,
            borderRadius: "6px",
            "&:hover": {
              bgcolor: "#1A3C28",
            },
          }}
        >
          Shop Now
        </Button>
      </Box>
    </Box>
  );
}