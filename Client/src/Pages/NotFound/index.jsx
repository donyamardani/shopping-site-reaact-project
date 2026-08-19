import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import SearchOffOutlinedIcon from "@mui/icons-material/SearchOffOutlined";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "75vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "background.default",
        direction: "ltr",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            textAlign: "center",
            backgroundColor: "background.paper",
            borderRadius: "20px",
            p: {
              xs: 4,
              sm: 6,
            },
            boxShadow: "0 8px 30px rgba(16,24,40,.08)",
          }}
        >
          <Box
            sx={{
              width: 90,
              height: 90,
              mx: "auto",
              mb: 3,
              borderRadius: "50%",
              backgroundColor: "rgba(47,111,237,.08)",
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SearchOffOutlinedIcon
              sx={{
                fontSize: 48,
              }}
            />
          </Box>

          <Typography
            sx={{
              fontSize: {
                xs: "80px",
                sm: "110px",
              },
              lineHeight: 1,
              fontWeight: 700,
              color: "primary.main",
              letterSpacing: "-4px",
            }}
          >
            404
          </Typography>

          <Typography
            variant="h4"
            component="h1"
            sx={{
              mt: 2,
              mb: 2,
              fontSize: {
                xs: "25px",
                sm: "32px",
              },
            }}
          >
            Page Not Found
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              lineHeight: 1.8,
              maxWidth: "430px",
              mx: "auto",
            }}
          >
            Sorry, the page you are looking for doesn't exist or may
            have been moved to another location.
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              flexWrap: "wrap",
              mt: 4,
            }}
          >
            <Button
              component={Link}
              to="/"
              variant="contained"
              sx={{
                px: 4,
                py: 1.2,
              }}
            >
              Back to Home
            </Button>

            <Button
              component={Link}
              to="/category"
              variant="outlined"
              sx={{
                px: 4,
                py: 1.2,
              }}
            >
              Browse Categories
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}