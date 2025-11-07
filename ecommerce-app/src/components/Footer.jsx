// import React from "react";
// import { Box, Typography, Link } from "@mui/material";

// export default function Footer() {
//   return (
//     <Box
//       component="footer"
//       sx={{
//         py: 3,
//         borderTop: "1px solid #ddd",
//         mt: "auto",
//         textAlign: "center",
//         backgroundColor: "#224F34",
//       }}
//     >
//       <Typography variant="body2" color="text.secondary">
//         © {new Date().getFullYear()} MY SHOP — All rights reserved
//       </Typography>
//       <Box sx={{ mt: 1, display: "flex", justifyContent: "center", gap: 2 }}>
//         <Link href="#" underline="hover" color="inherit">
//           About
//         </Link>
//         <Link href="#" underline="hover" color="inherit">
//           Contact
//         </Link>
//         <Link href="#" underline="hover" color="inherit">
//           Privacy
//         </Link>
//       </Box>
//     </Box>
//   );
// }

import React from "react";
import {
  Box,
  Typography,
  Grid,
  IconButton,
  TextField,
  Button,
  Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#224F34", // მუქი მწვანე ფონი
        color: "#fff",
        px: { xs: 3, md: 10 },
        py: { xs: 6, md: 10 },
        fontFamily: "'Playfair Display', serif",
      }}
    >
      <Grid container spacing={4}>
        {/* LOGO + SOCIAL MEDIA */}
        <Grid item xs={12} md={3}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Playfair Display', serif",
              mb: 2,
              color: "#C6E5C6",
              fontWeight: 700,
            }}
          >
            YourSphere
          </Typography>

          <Typography
            sx={{
              mb: 2,
              fontWeight: 600,
              fontSize: "0.9rem",
              color: "#C6E5C6",
              letterSpacing: 0.3,
            }}
          >
            SOCIAL MEDIA
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5 }}>
            <IconButton
              sx={{ color: "#fff", border: "1px solid #C6E5C6" }}
              size="small"
            >
              <FacebookIcon fontSize="small" />
            </IconButton>
            <IconButton
              sx={{ color: "#fff", border: "1px solid #C6E5C6" }}
              size="small"
            >
              <TwitterIcon fontSize="small" />
            </IconButton>
            <IconButton
              sx={{ color: "#fff", border: "1px solid #C6E5C6" }}
              size="small"
            >
              <InstagramIcon fontSize="small" />
            </IconButton>
          </Box>
        </Grid>

        {/* SHOP COLUMN */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            sx={{
              mb: 2,
              fontWeight: 700,
              color: "#C6E5C6",
              letterSpacing: 0.5,
            }}
          >
            SHOP
          </Typography>
          {["Product", "Overview", "Pricing", "Releases"].map((item) => (
            <Typography
              key={item}
              sx={{
                color: "#C6E5C6",
                mb: 0.7,
                cursor: "pointer",
                fontSize: "0.9rem",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              {item}
            </Typography>
          ))}
        </Grid>

        {/* COMPANY COLUMN */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            sx={{
              mb: 2,
              fontWeight: 700,
              color: "#C6E5C6",
              letterSpacing: 0.5,
            }}
          >
            COMPANY
          </Typography>
          {["About Us", "Contact", "News", "Support"].map((item) => (
            <Typography
              key={item}
              sx={{
                color: "#C6E5C6",
                mb: 0.7,
                cursor: "pointer",
                fontSize: "0.9rem",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              {item}
            </Typography>
          ))}
        </Grid>

        {/* SUBSCRIBE SECTION */}
        <Grid item xs={12} md={3}>
          <Typography
            sx={{
              mb: 2,
              fontWeight: 700,
              color: "#C6E5C6",
              letterSpacing: 0.5,
            }}
          >
            STAY UP TO DATE
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TextField
              placeholder="Enter your email"
              variant="outlined"
              size="small"
              sx={{
                flex: 1,
                bgcolor: "#fff",
                borderRadius: "4px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "transparent" },
                },
              }}
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: "#C6E5C6",
                color: "#224F34",
                fontWeight: 700,
                "&:hover": { bgcolor: "#b5dcb5" },
              }}
            >
              SUBMIT
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Divider */}
      <Divider sx={{ borderColor: "#C6E5C6", opacity: 0.3, my: 5 }} />

      {/* Bottom Text */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          color: "#C6E5C6",
          fontSize: "0.85rem",
        }}
      >
        <Typography>© 2025 SheSphere. All rights reserved.</Typography>
        <Box sx={{ display: "flex", gap: 3 }}>
          <Typography sx={{ cursor: "pointer" }}>Terms</Typography>
          <Typography sx={{ cursor: "pointer" }}>Privacy</Typography>
          <Typography sx={{ cursor: "pointer" }}>Cookies</Typography>
        </Box>
      </Box>
    </Box>
  );
}
