import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Badge, useTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Store/Slices/AuthSlice";

export default function Navbar() {
  const { token } = useSelector((state) => state.auth);
  const cartQuantity = useSelector((state) => state.cart.items).length;
  const dispatch = useDispatch();
  const location = useLocation();
  const theme = useTheme();

  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Products", path: "/products/all/all-category" },
    { title: "Categories", path: "/category" },
    { title: "About", path: "/about" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          {/* Logo - Desktop */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <ShoppingBagOutlinedIcon sx={{ color: "primary.main", fontSize: 28 }} />
            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 800,
                letterSpacing: ".1rem",
                color: "text.primary",
                fontFamily: "inherit",
              }}
            >
              FASHION STORE
            </Typography>
          </Box>

          {/* Mobile Menu Icon */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="navigation menu"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "left" }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
              PaperProps={{
                sx: { borderRadius: 2, minWidth: 180, mt: 1 },
              }}
            >
              {navLinks.map((link) => (
                <MenuItem
                  key={link.title}
                  component={Link}
                  to={link.path}
                  onClick={handleCloseNavMenu}
                  selected={location.pathname === link.path}
                >
                  <Typography sx={{ textAlign: "center", fontWeight: 500 }}>
                    {link.title}
                  </Typography>
                </MenuItem>
              ))}
              {!token ? (
                <MenuItem
                  component={Link}
                  to="/auth"
                  onClick={handleCloseNavMenu}
                >
                  <Typography sx={{ fontWeight: 600, color: "primary.main" }}>
                    Login / Register
                  </Typography>
                </MenuItem>
              ) : (
                <MenuItem
                  onClick={() => {
                    handleCloseNavMenu();
                    dispatch(logout());
                  }}
                >
                  <Typography sx={{ fontWeight: 600, color: "error.main" }}>
                    Logout
                  </Typography>
                </MenuItem>
              )}
            </Menu>
          </Box>

          {/* Logo - Mobile */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <ShoppingBagOutlinedIcon sx={{ color: "primary.main", fontSize: 24 }} />
            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 800,
                letterSpacing: ".1rem",
                color: "text.primary",
                fontSize: "1.1rem",
              }}
            >
              FASHION STORE
            </Typography>
          </Box>

          {/* Desktop Navigation Links */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
            }}
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Button
                  key={link.title}
                  component={Link}
                  to={link.path}
                  sx={{
                    my: 2,
                    color: isActive ? "primary.main" : "text.secondary",
                    fontWeight: isActive ? 700 : 500,
                    textTransform: "none",
                    fontSize: "0.95rem",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "primary.main",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {link.title}
                </Button>
              );
            })}

            {!token ? (
              <Button
                component={Link}
                to="/auth"
                variant="contained"
                disableElevation
                sx={{
                  ml: 1,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2.5,
                }}
              >
                Login / Register
              </Button>
            ) : (
              <Button
                onClick={() => dispatch(logout())}
                variant="outlined"
                color="error"
                sx={{
                  ml: 1,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2.5,
                }}
              >
                Logout
              </Button>
            )}
          </Box>

          {/* Cart Icon */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              component={Link}
              to="/cart"
              sx={{
                color: "text.primary",
                transition: "transform 0.2s ease",
                "&:hover": {
                  transform: "scale(1.08)",
                  backgroundColor: "rgba(0,0,0,0.04)",
                },
              }}
            >
              <Badge badgeContent={cartQuantity} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}