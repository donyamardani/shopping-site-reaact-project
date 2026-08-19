import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import {
  ShoppingBagOutlined,
  LocalShippingOutlined,
  VerifiedOutlined,
  SupportAgentOutlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import notify from "../../Utils/Notify";

export default function About() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_BASE_API + "category"
        );

        const data = await res.json();

        setCategories(data.data);
      } catch (error) {
        notify("error", "Connect to API failed");
      }
    })();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
        direction: "ltr",
      }}
    >
      {/* Hero */}
      <Box
        sx={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,.72), rgba(0,0,0,.25)), url('/images/about.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: {
            xs: "420px",
            md: "520px",
          },
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              maxWidth: "650px",
              color: "white",
              textAlign: "left",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                fontWeight: 700,
                letterSpacing: "3px",
                color: "primary.light",
              }}
            >
              ABOUT OUR STORE
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: {
                  xs: "38px",
                  sm: "50px",
                  md: "64px",
                },
                lineHeight: 1.1,
                mt: 1,
                mb: 3,
                fontWeight: 700,
              }}
            >
              Fashion made
              <br />
              for everyone.
            </Typography>

            <Typography
              sx={{
                fontSize: {
                  xs: "16px",
                  md: "18px",
                },
                lineHeight: 1.9,
                color: "rgba(255,255,255,.88)",
                maxWidth: "580px",
              }}
            >
              Discover carefully selected fashion pieces designed to
              make everyday style simple, comfortable and inspiring.
              From women and men to kids, we bring fashion for every
              member of the family.
            </Typography>

            <Button
              component={Link}
              to="/category"
              variant="contained"
              sx={{
                mt: 4,
                px: 4,
                py: 1.4,
              }}
            >
              Explore Collection
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Story */}
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{
            xs: 4,
            md: 8,
          }}
          alignItems="center"
          sx={{
            py: {
              xs: 7,
              md: 10,
            },
          }}
        >
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: "relative",
                height: {
                  xs: "320px",
                  md: "460px",
                },
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(16,24,40,.1)",
              }}
            >
              <Box
                component="img"
                src="/images/about-story.png"
                alt="Our fashion store"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              OUR STORY
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
                mb: 3,
                fontSize: {
                  xs: "32px",
                  md: "44px",
                },
              }}
            >
              More than just clothing.
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.9,
                mb: 2,
              }}
            >
              We believe that what you wear is more than just clothing.
              It is a reflection of your personality, your lifestyle and
              the way you feel about yourself.
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.9,
                mb: 2,
              }}
            >
              Our goal is to make fashion easier and more enjoyable by
              bringing together carefully selected products for women,
              men and kids in one place.
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.9,
              }}
            >
              Quality, comfort, modern design and a smooth shopping
              experience are at the heart of everything we do.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* Categories from API */}
      <Box
        sx={{
          backgroundColor: "background.paper",
          py: {
            xs: 7,
            md: 10,
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: "left",
              mb: 5,
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              OUR COLLECTION
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontSize: {
                  xs: "32px",
                  md: "44px",
                },
              }}
            >
              Find your style
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "text.secondary",
                maxWidth: "650px",
                lineHeight: 1.8,
              }}
            >
              Explore our collections and discover the latest styles
              selected for every member of the family.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {categories.map((category) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={category._id}
              >
                <Card
                  sx={{
                    height: "100%",
                    overflow: "hidden",
                    borderRadius: "16px",
                    transition: "all .3s ease",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      boxShadow:
                        "0 12px 30px rgba(16,24,40,.12)",
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={
                      import.meta.env.VITE_BASE_URL +
                      category.image?.[0]
                    }
                    alt={category.title}
                    sx={{
                      width: "100%",
                      height: "280px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 600,
                        mb: 1,
                      }}
                    >
                      {category.title}
                    </Typography>

                    <Button
                      component={Link}
                      to={`/products/${category._id}/${category.title.replaceAll(
                        " ",
                        "-"
                      )}`}
                      variant="text"
                      sx={{
                        px: 0,
                        color: "primary.main",
                      }}
                    >
                      Explore Category →
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="lg">
        <Box
          sx={{
            py: {
              xs: 7,
              md: 10,
            },
          }}
        >
          <Box sx={{ textAlign: "left", mb: 5 }}>
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              WHY SHOP WITH US
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontSize: {
                  xs: "32px",
                  md: "42px",
                },
              }}
            >
              Shopping made simple.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {[
              {
                icon: <VerifiedOutlined />,
                title: "Quality Products",
                text: "We carefully select products with quality, comfort and style in mind.",
              },
              {
                icon: <ShoppingBagOutlined />,
                title: "Wide Selection",
                text: "Discover fashion for women, men and kids all in one place.",
              },
              {
                icon: <LocalShippingOutlined />,
                title: "Fast Delivery",
                text: "We work to get your order prepared and delivered as quickly as possible.",
              },
              {
                icon: <SupportAgentOutlined />,
                title: "Customer Support",
                text: "Our support team is here to help you throughout your shopping experience.",
              },
            ].map((item) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                key={item.title}
              >
                <Box
                  sx={{
                    height: "100%",
                    p: 3,
                    borderRadius: "16px",
                    backgroundColor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: "12px",
                      backgroundColor: "primary.main",
                      color: "primary.contrastText",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      mb: 1,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.8,
                    }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* CTA */}
      <Box
        sx={{
          backgroundColor: "primary.main",
          color: "white",
          py: {
            xs: 6,
            md: 8,
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: {
                xs: "flex-start",
                md: "center",
              },
              justifyContent: "space-between",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              gap: 3,
            }}
          >
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontSize: {
                    xs: "28px",
                    md: "38px",
                  },
                  fontWeight: 700,
                }}
              >
                Ready to find your style?
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "rgba(255,255,255,.85)",
                }}
              >
                Explore our latest collections today.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/category"
              variant="contained"
              sx={{
                backgroundColor: "white",
                color: "primary.main",
                px: 4,
                py: 1.3,
                "&:hover": {
                  backgroundColor: "#f4f4f4",
                },
              }}
            >
              Shop Now
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}