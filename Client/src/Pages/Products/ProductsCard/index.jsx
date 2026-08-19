import React from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { add, remove } from "../../../Store/Slices/CartSlice";

export default function ProductsCard({ description, img, name, id, price }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // find current quantity of this product already in the cart
  const cartQuantity = useSelector((state) => state.cart.items).filter(
    (e) => e._id == id
  )[0]?.cartQuantity;

  const detailsPath = `/product-details/${id}/${name.replaceAll(" ", "_")}`;

  const handleAdd = (e) => {
    e.stopPropagation();
    dispatch(add({ _id: id, name, price, images: img, description }));
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    dispatch(remove(id));
  };

  return (
    <Card
      onClick={() => navigate(detailsPath)}
      sx={{
        width: 260,
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform .18s ease, box-shadow .18s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 24px rgba(16,24,40,0.12)",
        },
        "&:hover .quick-actions": {
          opacity: 1,
          transform: "translateY(0)",
        },
      }}
    >
      {/* Image + quick actions overlay */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          alt={name}
          image={import.meta.env.VITE_BASE_URL + img[0]}
          sx={{ height: 260, width: "100%", objectFit: "cover", bgcolor: "grey.100" }}
        />

        {/* quick view, appears on hover, hidden on touch devices where it's not reachable anyway */}
        <Stack
          className="quick-actions"
          direction="row"
          spacing={1}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            opacity: { xs: 1, md: 0 },
            transform: { xs: "translateY(0)", md: "translateY(-6px)" },
            transition: "all .18s ease",
          }}
        >
          <IconButton
            component={Link}
            to={detailsPath}
            onClick={(e) => e.stopPropagation()}
            size="small"
            aria-label="Quick view"
            sx={{
              bgcolor: "common.white",
              boxShadow: "0 2px 8px rgba(16,24,40,0.15)",
              "&:hover": { bgcolor: "grey.100" },
            }}
          >
            <VisibilityOutlinedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Box>

      {/* Content — kept minimal on purpose: name, price, one-line CTA row */}
      <Box sx={{ p: 1.75 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            lineHeight: 1.3,
            mb: 0.5,
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {name}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: 1.25,
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Typography>

        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
            ${price}
          </Typography>

          {/* Quick order: one tap add, or a compact quantity stepper if already in cart */}
          {cartQuantity ? (
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.5}
              onClick={(e) => e.stopPropagation()}
              sx={{
                bgcolor: "primary.main",
                borderRadius: "10px",
                color: "common.white",
              }}
            >
              <IconButton size="small" onClick={handleRemove} sx={{ color: "inherit" }}>
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ minWidth: 18, textAlign: "center", fontWeight: 600 }}>
                {cartQuantity}
              </Typography>
              <IconButton size="small" onClick={handleAdd} sx={{ color: "inherit" }}>
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>
          ) : (
            <Button
              onClick={handleAdd}
              variant="contained"
              size="small"
              startIcon={<ShoppingCartOutlinedIcon fontSize="small" />}
              sx={{ borderRadius: "10px", px: 1.5 }}
            >
              Add
            </Button>
          )}
        </Stack>
      </Box>
    </Card>
  );
}