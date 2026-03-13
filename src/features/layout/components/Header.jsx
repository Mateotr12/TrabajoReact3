import React from "react";
import { NavLink } from "react-router-dom";

import { AppBar, Toolbar, Button, Typography, Stack, IconButton, InputBase, Badge, Box } from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import ArticleIcon from "@mui/icons-material/Article";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SearchIcon from "@mui/icons-material/Search";

export const Header = () => {
  return (
    <AppBar position="sticky" sx={{ background: "#1e1e2f" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: { xs: 2, md: 4 } }}>

        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          ClapsON
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button component={NavLink} to="/" color="inherit" startIcon={<HomeIcon />} sx={{ textTransform: "none" }}>
            Home
          </Button>
          <Button component={NavLink} to="/articles" color="inherit" startIcon={<ArticleIcon />} sx={{ textTransform: "none" }}>
            Productos
          </Button>
          <Button component={NavLink} to="/offers" color="inherit" startIcon={<ArticleIcon />} sx={{ textTransform: "none" }}>
            Hooks
          </Button>
          <Button component={NavLink} to="/offers" color="inherit" startIcon={<LocalOfferIcon />} sx={{ textTransform: "none" }}>
            Ofertas
          </Button>
        </Stack>

        <Box sx={{ display: "flex", alignItems: "center", background: "#ffffff15", padding: "2px 10px", borderRadius: "20px" }}>
          <SearchIcon />
          <InputBase placeholder="Buscar productos..." sx={{ ml: 1, color: "white" }} />
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <IconButton color="inherit">
            <Badge badgeContent={2} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit" component={NavLink} to="/myaccount">
  <AccountCircleIcon />
</IconButton>
        </Stack>

      </Toolbar>
    </AppBar>
  );
};