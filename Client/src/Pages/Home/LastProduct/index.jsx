import React, { useEffect, useState } from "react";
import notify from "../../../Utils/Notify";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { imgUrl } from "../../../Utils/imgUrl";

import "./style.css";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function LastProduct() {
  const [slider, setSlider] = useState();

  const slidesPerView = 3;
  const canLoop = (slider?.length || 0) > slidesPerView * 2;

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_BASE_API + "product?sort=-createdAt&limit=7"
        );

        const data = await res.json();

        setSlider(data.data);
      } catch (error) {
        notify("error", "this conection is faild");
      }
    })();
  }, []);

  const item = slider?.map((e, index) => (
    <SwiperSlide
      key={index}
      style={{
        height: "100%",
        padding: "8px 5px 20px",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          boxShadow: "0 4px 15px rgba(0,0,0,.12)",
          width: "100%",
          height: "100%",
          backgroundColor: "white",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transition: "all .3s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 10px 25px rgba(0,0,0,.18)",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "230px",
            overflow: "hidden",
            backgroundColor: "#f7f7f7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={imgUrl(e.images)} alt={e.name} 
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              padding: "15px",
              boxSizing: "border-box",
              borderRadius:"30px"
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "15px 15px 18px",
          }}
        >
          <Typography
            px={"10px"}
            variant="h3"
            component={"h2"}
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1.5,
              minHeight: "60px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {e.name}
          </Typography>

          <Typography
            px={"10px"}
            variant="body2"
            sx={{
              color: "#666",
              lineHeight: 1.8,
              mt: "8px",
              minHeight: "58px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {e.description.split(" ").slice(0, 10).join(" ")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              marginTop: "auto",
              paddingTop: "15px",
            }}
          >
            <Button
              variant="contained"
              sx={{
                borderRadius: "10px",
                padding: "9px 18px",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "0 4px 10px rgba(0,0,0,.15)",
                },
              }}
            >
              <Link
                style={{
                  color: "white",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
                to={`/product-details/${e._id}/${e.name.replaceAll(" ", "-")}`}
              >
                more information
              </Link>
            </Button>
          </Box>
        </Box>
      </Box>
    </SwiperSlide>
  ));

  return (
    <Box
      sx={{
        borderRadius: "30px",
        overflow: "hidden",
        width: "90%",
        backgroundColor: "gainsboro",
        padding: "25px 30px 35px",
        margin: "50px auto",
        boxSizing: "border-box",
      }}
    >
      <Typography
        align="center"
        variant="h3"
        mb={"30px"}
        sx={{
          fontSize: {
            xs: "26px",
            md: "32px",
          },
          fontWeight: 700,
        }}
      >
        Last Products
      </Typography>

      <Box
        mt={"20px"}
        sx={{
          width: "100%",
          height: "60vh",
          minHeight: "470px",
          padding: "5px 35px 25px",
          boxSizing: "border-box",
        }}
      >
      {slider?.length > 0 && (
  <Swiper
    key={slider.length}
    slidesPerView={slidesPerView}
    spaceBetween={30}
    loop={canLoop}
    pagination={{ clickable: true }}
    autoplay={{ delay: 3000, disableOnInteraction: false }}
    modules={[Pagination, Navigation, Autoplay]}
    className="lastProduct"
    style={{ width: "100%", height: "100%", paddingBottom: "35px" }}
  >
    {item}
  </Swiper>
)}
      </Box>
    </Box>
  );
}