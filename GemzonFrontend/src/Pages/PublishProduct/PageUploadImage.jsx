import { Box, Grid } from "@mui/material";
import React from "react";
import SideBar from "../../components/SideBar";
import Navbar from "../../components/NavBar";
import PublishProductUpBar from "../PublishProduct/PublishProductUpBar";
import ProductDetailsMain from "./ProductDetailsMain";
import UploadPicturesSection from "./UploadPicturesSection";
const ProductDetails = () => {
  return (
    <>
      <Box display={"flex"}>
        <SideBar></SideBar>
        <Grid container>
          <Grid item xs={12}>
            {/* Full-width Navbar */}
            <Navbar />
          </Grid>
          <Grid item xs={12}>
            {/* Right-aligned DashboardBar */}
            <PublishProductUpBar />
          </Grid>

          <Grid item xs={12}>
            <UploadPicturesSection />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProductDetails;
