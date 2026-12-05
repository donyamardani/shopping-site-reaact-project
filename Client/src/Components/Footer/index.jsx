import React from "react";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  IconButton,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products/all/all-category" },
  { label: "Categories", to: "/category" },
  { label: "About Us", to: "/about" },
];

const categoryLinks = [
  { label: "Men Collection", to: "/products/all/all-category" },
  { label: "Women Collection", to: "/products/all/all-category" },
  { label: "Kids Collection", to: "/products/all/all-category" },
];

const socialLinks = [
  { icon: <FacebookIcon fontSize="small" />, href: "https://facebook.com", label: "Facebook" },
  { icon: <InstagramIcon fontSize="small" />, href: "https://instagram.com", label: "Instagram" },
  { icon: <TwitterIcon fontSize="small" />, href: "https://twitter.com", label: "Twitter" },
];

const trustPoints = [
  { icon: <LocalShippingOutlinedIcon fontSize="small" />, label: "Fast, tracked delivery" },
  { icon: <VerifiedUserOutlinedIcon fontSize="small" />, label: "100% Secure checkout" },
  { icon: <SupportAgentOutlinedIcon fontSize="small" />, label: "Support 7 days a week" },
];

function FooterLink({ to, children }) {
  return (
    <MuiLink
      component={Link}
      to={to}
      underline="none"
      sx={{
        color: "text.secondary",
        fontSize: "0.9rem",
        transition: "all 0.2s ease",
        "&:hover": { 
          color: "primary.main",
          transform: "translateX(3px)",
        },
        display: "inline-block",
      }}
    >
      {children}
    </MuiLink>
  );
}

export default function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: "#f9fafb", 
        mt: "60px",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Trust Bar */}
      <Box sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-around"
            alignItems="center"
            spacing={{ xs: 2, sm: 2 }}
            sx={{ py: 2.5 }}
          >
            {trustPoints.map((t) => (
              <Stack key={t.label} direction="row" alignItems="center" spacing={1.5}>
                <Box sx={{ color: "primary.main", display: "flex" }}>{t.icon}</Box>
                <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 500 }}>
                  {t.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Main Footer Content */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Grid container spacing={{ xs: 4, md: 4 }}>
          {/* Brand Info */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Stack direction="row" alignItems="center" gap={1} mb={2}>
              <ShoppingBagOutlinedIcon sx={{ color: "primary.main", fontSize: 26 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "1px" }}>
                FASHION STORE
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 2.5, maxWidth: 320 }}>
              Discover curated fashion pieces designed to make everyday style simple, 
              comfortable, and inspiring for the whole family.
            </Typography>
            <Stack direction="row" spacing={1}>
              {socialLinks.map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  size="small"
                  sx={{
                    color: "text.secondary",
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      color: "primary.main", 
                      borderColor: "primary.main",
                      bgcolor: "transparent",
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2.5, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Quick Links
            </Typography>
            <Stack spacing={1.5}>
              {quickLinks.map((l) => (
                <FooterLink key={l.label} to={l.to}>
                  {l.label}
                </FooterLink>
              ))}
            </Stack>
          </Grid>

          {/* Categories */}
          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2.5, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Categories
            </Typography>
            <Stack spacing={1.5}>
              {categoryLinks.map((l) => (
                <FooterLink key={l.label} to={l.to}>
                  {l.label}
                </FooterLink>
              ))}
            </Stack>
          </Grid>

          {/* Contact Details */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2.5, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Contact Us
            </Typography>
            <Stack spacing={1.8}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <LocationOnOutlinedIcon fontSize="small" sx={{ mt: "2px", color: "primary.main" }} />
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  123 Fashion Ave, Cairo, Egypt
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <PhoneOutlinedIcon fontSize="small" sx={{ color: "primary.main" }} />
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  +20 100 000 0000
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <EmailOutlinedIcon fontSize="small" sx={{ color: "primary.main" }} />
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  support@fashionstore.com
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Divider sx={{ borderColor: "divider" }} />

      {/* Bottom Copyright */}
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          gap={1.5}
          sx={{ py: 3 }}
        >
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            © {new Date().getFullYear()} FASHION STORE. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            <MuiLink component={Link} to="/about" underline="hover" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
              Privacy Policy
            </MuiLink>
            <MuiLink component={Link} to="/about" underline="hover" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
              Terms of Service
            </MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}