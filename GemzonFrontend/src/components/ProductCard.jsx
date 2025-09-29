import {
  Avatar,
  Box,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import ProductImage from "../assets/Gems/img11.jpg";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
const ProductCard = ({ id, title, price, country, imgUrl }) => {
  return (
    <Box
      border={1}
      padding={2}
      display={"flex"}
      borderRadius={3}
      boxShadow={2}
      borderColor={"lightgray"}
      width={250}
    >
      <Grid
        container
        display={"flex"}
        flexDirection={"column"}
        gap={2}
        justifyContent={"center"}
      >
        <Grid item display={"flex"} justifyContent={"center"}>
          <img
            src={imgUrl}
            alt="Product img"
            width={"200px"}
            height={"200px"}
            style={{
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </Grid>
        <Grid item>
          <Divider />
        </Grid>

        <Grid item>
          <Typography variant="body1" color="initial" fontWeight={"bold"}>
            {/* Top neon blue color no tourmaline Paraiba */}
            {title}
          </Typography>
        </Grid>
        <Grid
          item
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Stack>
            <Typography variant="body1" color="initial" fontWeight={"bold"}>
              {/* $500.98 */}
              {price}
            </Typography>
            <Typography variant="body1" color="initial" sx={{ color: "red" }}>
              Available in {country}
            </Typography>
          </Stack>
          <Avatar sx={{ bgcolor: "#A8A0B4" }}>
            <ShoppingCartIcon sx={{ color: "black" }} />
          </Avatar>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductCard;
