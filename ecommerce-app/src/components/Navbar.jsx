import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  IconButton,
  Button,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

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
        backgroundColor: "#224F34",
        width: "100%",
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}>
      <Toolbar 
        sx={{ 
          display: "flex", 
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "100vw",
          px: { xs: 2, sm: 3, md: 4 }
        }}
      >
        <Typography variant="h6" noWrap component="div">
          MY SHOP
        </Typography>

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

        <Box sx={{ display: "flex", gap: 2, alignItems: "center", wordWrap: "nowrap" }}>
          <IconButton color="inherit">
            <FavoriteBorderIcon />
          </IconButton>
          <IconButton color="inherit">
            <ShoppingCartOutlinedIcon />
          </IconButton>
          <Button color="inherit" variant="outlined">
            Sign In
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}