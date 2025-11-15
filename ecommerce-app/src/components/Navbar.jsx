import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  InputBase,
  IconButton,
  Button,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Link, useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { useCart } from "./CartContext";

const Search = styled("form")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": { backgroundColor: alpha(theme.palette.common.white, 0.25) },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: { marginLeft: theme.spacing(1), width: "auto" },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: { width: "25ch" },
  },
}));

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("login"); // "login", "register" ან "forgot"

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const encoded = encodeURIComponent(query.trim());
    if (!encoded) return;
    navigate(`/?q=${encoded}`);
    window.dispatchEvent(new Event("search-changed"));
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{ backgroundColor: "#224F34", width: "100%", left: 0, right: 0 }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            px: { xs: 2, sm: 3, md: 6 },
          }}
        >
          {/* Logo */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: "white",
              fontWeight: 700,
              letterSpacing: 1,
              fontFamily: "'Playfair Display', serif",
            }}
          >
            YourSphere
          </Typography>

          {/* Menu links */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 4 }}>
            <Button color="inherit" 
             onClick={() => {
             const el = document.getElementById("home-section");
             if (el) el.scrollIntoView({ behavior: "smooth" });
       }}
       >
              HOME
            </Button>
            <Button color="inherit" 
             onClick={() => {
             const el = document.getElementById("shop-section");
             if (el) el.scrollIntoView({ behavior: "smooth" });
           }}
        >
              SHOP
            </Button>
            <Button color="inherit" 
            onClick={() => {
            const el = document.getElementById("contact-us-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
  >
              CONTACT
            </Button>
          </Box>

          {/* Search bar */}
          <Search onSubmit={handleSubmit}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search products…"
              inputProps={{ "aria-label": "search" }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </Search>

          {/* Icons */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <IconButton color="inherit" component={Link} to="/favorites">
              <FavoriteBorderIcon />
            </IconButton>

            <IconButton color="inherit" component={Link} to="/cart">
              <Badge
                badgeContent={totalItems}
                color="error"
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    fontSize: "0.7rem",
                    height: 18,
                    minWidth: 18,
                  },
                }}
              >
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            {/* 🔹 Sign In ღილაკი */}
            <IconButton
              color="inherit"
              onClick={handleOpen}
              sx={{
                border: "1px solid white",
                borderRadius: "20px",
                px: 2,
                py: 0.5,
                ml: 1,
                fontSize: "0.85rem",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              Sign In
            </IconButton>

            <IconButton sx={{ display: { sm: "none" }, color: "white" }}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sign In Modal */}
      <Dialog open={open} onClose={handleClose}>
        {step === "login" && (
          <>
            <DialogTitle
              sx={{ textAlign: "center", fontWeight: "bold", color: "#224F34" }}
            >
              Sign In
            </DialogTitle>

            <DialogContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: 3,
                minWidth: 320,
              }}
            >
              <TextField label="Email" type="email" fullWidth required />
              <TextField label="Password" type="password" fullWidth required />

              <Typography
                variant="body2"
                sx={{
                  color: "#224F34",
                  textAlign: "right",
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => setStep("forgot")}
              >
                Forgot password?
              </Typography>
            </DialogContent>

            <DialogActions
              sx={{ justifyContent: "center", flexDirection: "column", pb: 2 }}
            >
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#224F34",
                  "&:hover": { backgroundColor: "#1a3d29" },
                  px: 4,
                  mb: 1,
                }}
                onClick={handleClose}
              >
                Login
              </Button>

              <Typography
                variant="body2"
                sx={{
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => setStep("register")}
              >
                Don’t have an account? <b>Sign up</b>
              </Typography>
            </DialogActions>
          </>
        )}

        {step === "register" && (
          <>
            <DialogTitle
              sx={{
                textAlign: "center",
                fontWeight: "bold",
                color: "#224F34",
              }}
            >
              Create Account
            </DialogTitle>
            <DialogContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: 3,
                minWidth: 320,
              }}
            >
              <TextField label="Full Name" fullWidth required />
              <TextField label="Email" type="email" fullWidth required />
              <TextField label="Password" type="password" fullWidth required />
            </DialogContent>
            <DialogActions
              sx={{ justifyContent: "center", flexDirection: "column", pb: 2 }}
            >
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#224F34",
                  "&:hover": { backgroundColor: "#1a3d29" },
                  px: 4,
                  mb: 1,
                }}
                onClick={handleClose}
              >
                Sign Up
              </Button>

              <Typography
                variant="body2"
                sx={{
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => setStep("login")}
              >
                Already have an account? <b>Sign in</b>
              </Typography>
            </DialogActions>
          </>
        )}

        {step === "forgot" && (
          <>
            <DialogTitle
              sx={{
                textAlign: "center",
                fontWeight: "bold",
                color: "#224F34",
              }}
            >
              Reset Password
            </DialogTitle>
            <DialogContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: 3,
                minWidth: 320,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Enter your email address and we’ll send you a link to reset your password.
              </Typography>
              <TextField label="Email" type="email" fullWidth required />
            </DialogContent>
            <DialogActions
              sx={{ justifyContent: "center", flexDirection: "column", pb: 2 }}
            >
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#224F34",
                  "&:hover": { backgroundColor: "#1a3d29" },
                  px: 4,
                  mb: 1,
                }}
                onClick={() => setStep("login")}
              >
                Send Link
              </Button>

              <Typography
                variant="body2"
                sx={{
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => setStep("login")}
              >
                Back to Sign In
              </Typography>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}