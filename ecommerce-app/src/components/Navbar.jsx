import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  InputBase,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  // useTheme,
  // useMediaQuery,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { ListItemButton } from "@mui/material";

// ფერების პალიტრა
const colors = {
  background: "#a9d4a9ff", // ფიგმის ღია მწვანე
  text: "#a4cea6ff",       // მუქი მწვანე-შავი ტექსტი
  accent: "#224F34",     // ღრმა მწვანე
};

const Search = styled("form")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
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
    [theme.breakpoints.up("md")]: {
      width: "25ch",
    },
  },
}));

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  // const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const encoded = encodeURIComponent(query.trim());
    if (encoded.length === 0) return;
    const url = `${window.location.pathname}?q=${encoded}`;
    window.history.pushState({}, "", url);
    window.dispatchEvent(new Event("search-changed"));
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        backgroundColor: colors.accent,
        color: colors.text,
        width: "100%",
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}>
      <Toolbar 
        sx={{ 
          display: "flex", 
          justifyContent: "space-between",
          width: "auto",
          maxWidth: "100vw",
          px: { xs: 2, sm: 3, md: 4 }
        }}
      >
        {/* Logo */}
        <Typography variant="h5"
         noWrap component="div"
         sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          YourSphere
        </Typography>

 {/* ---------- CENTER MENU ---------- */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 5,
            fontWeight: 500,
            fontSize: "0.95rem",
            color: colors.text,
          }}
        >
          {["HOME", "SHOP", "ABOUT US", "CONTACT"].map((link) => (
            <Typography
              key={link}
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: colors.accent },
                transition: "color 0.3s ease",
              }}
            >
              {link}
            </Typography>
          ))}
        </Box>

  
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

        {/* Desktop Actions */}
        <Box sx={{ 
          display: { xs: "none", md: "flex" }, 
          gap: 2, 
          alignItems: "center", 
          wordWrap: "nowrap" 
        }}>
          <IconButton color="inherit">
            <FavoriteBorderIcon />
          </IconButton>
          <IconButton sx={{ color: colors.text }}>
            <ShoppingBagOutlinedIcon />
          </IconButton>
          <Button color="inherit" variant="outlined">
            Sign In
          </Button>
        </Box>

        {/* Mobile Menu Button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="end"
          onClick={handleDrawerToggle}
          sx={{ display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 240,
            backgroundColor: colors.accent,
            color: colors.text
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <List>
            {["HOME", "SHOP", "ABOUT US", "CONTACT"].map((text) => (
              <ListItemButton key={text}>
                <ListItemText primary={text} />
              </ListItemButton>
            ))}
          </List>
          <Box sx={{ mt: 2, p: 2 }}>
            <Search onSubmit={handleSubmit} sx={{ mb: 2 }}>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search products…"
                inputProps={{ "aria-label": "search" }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                fullWidth
              />
            </Search>
            <Button color="inherit" variant="outlined" fullWidth sx={{ mt: 2 }}>
              Sign In
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}