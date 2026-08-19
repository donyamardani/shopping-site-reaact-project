import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { useParams } from "react-router-dom";
import { Stack, Typography, Chip, Skeleton, Container } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ProductsCard from "./ProductsCard";

function valuetext(value) {
  return `$${value}`;
}

const sortOptions = [
  { value: "-createdAt", label: "Newest" },
  { value: "-price", label: "Price: High to Low" },
  { value: "price", label: "Price: Low to High" },
];

export default function Products() {
  const { id } = useParams();
  const [products, setProducts] = useState();
  const [price, setPrice] = useState([0, 1000]);
  const [sort, setSort] = useState("-createdAt");

  const handleSort = (event) => {
    setSort(event.target.value);
  };

  const handlePrice = (event, newValue) => {
    setPrice(newValue);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_BASE_API +
            `product?filters[price][$gte]=${price[0]}&filters[price][$lte]=${
              price[1]
            }${id == "all" ? "" : `&filters[categoryId][$eq]=${id}`}&sort=${sort}`
        );
        const data = await res.json();
        setProducts(data.data);
      } catch (error) {
        notify("error", "connect to api failed");
      }
    })();
  }, [price, sort, id]);

  const items = products?.map((e, index) => (
    <ProductsCard
      key={index}
      description={e.description}
      img={e.images}
      id={e._id}
      name={e.name}
      price={e.price}
    />
  ));

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "80vh" }}>
      {/* Sticky, compact filter bar — one row, no page real-estate wasted on tall boxed filters */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 5,
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            spacing={{ xs: 1.5, md: 3 }}
            sx={{ py: 1.75 }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <TuneOutlinedIcon fontSize="small" sx={{ color: "text.secondary" }} />
              <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
                Filters
              </Typography>
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems="center"
              spacing={{ xs: 1.5, sm: 4 }}
              flex={1}
            >
              <Stack sx={{ width: { xs: "100%", sm: 260 } }} spacing={0.25}>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Price: ${price[0]} – ${price[1]}
                </Typography>
                <Slider
                  getAriaLabel={() => "Price range"}
                  value={price}
                  step={20}
                  onChange={handlePrice}
                  min={0}
                  max={1000}
                  size="small"
                  valueLabelDisplay="auto"
                  getAriaValueText={valuetext}
                />
              </Stack>
            </Stack>

            <FormControl size="small" sx={{ width: { xs: "100%", md: 220 } }}>
              <InputLabel id="sort">Sort by</InputLabel>
              <Select id="sort" value={sort} label="Sort by" onChange={handleSort}>
                {sortOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Container>
      </Box>

      {/* Product grid */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent={{ xs: "center", sm: "flex-start" }}
          gap={2.5}
        >
          {products
            ? items
            : Array.from(new Array(8)).map((_, i) => (
                <Skeleton
                  key={i}
                  variant="rounded"
                  width={260}
                  height={370}
                  sx={{ borderRadius: "16px" }}
                />
              ))}

          {products && products.length === 0 && (
            <Stack alignItems="center" justifyContent="center" sx={{ width: "100%", py: 8 }}>
              <Typography variant="h6" sx={{ color: "text.secondary" }}>
                No products match these filters
              </Typography>
              <Chip
                label="Reset price range"
                onClick={() => setPrice([0, 1000])}
                sx={{ mt: 2 }}
                variant="outlined"
              />
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  );
}