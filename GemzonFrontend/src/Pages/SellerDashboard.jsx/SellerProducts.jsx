import React from "react";
import NavBar from "./NavBar";
import SideBar from "./SideBar";
import { Box, Grid, Stack, Button } from "@mui/material";
import SellerTable from "./SellerTable";
import UploadIcon from "@mui/icons-material/Upload";
import { useNavigate } from "react-router-dom";
const SellerProducts = () => {
  const navigate = useNavigate();
  const handleUploadProduct = () => {
    console.log("hi");
    navigate("/InputProductDetails");
  };
  return (
    <>
      <Box display={"flex"}>
        <SideBar></SideBar>
        <Grid container display={"flex"}>
          <Grid item xs={12}>
            <NavBar></NavBar>
          </Grid>
          <Grid item xs={12} display={"flex"} m={2} justifyContent={"flex-end"}>
            <Button
              variant="contained"
              color="primary"
              endIcon={<UploadIcon />}
              onClick={(e) => {
                handleUploadProduct();
              }}
            >
              Upload Products
            </Button>
          </Grid>
          <Grid
            item
            xs={12}
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            boxShadow={7}
            m={2}
          >
            <SellerTable></SellerTable>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default SellerProducts;
