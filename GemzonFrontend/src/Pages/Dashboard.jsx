import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { Box, Grid, Pagination, Typography } from "@mui/material";
import Navbar from "../components/NavBar";
import DashboardBar from "../components/DashboardBar";
import ProductCard from "../components/ProductCard";
import { Link, useNavigate, useLocation } from "react-router-dom";

import PropTypes from "prop-types";
import Backdrop from "@mui/material/Backdrop";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { useSpring, animated } from "@react-spring/web";
const Dashboard = () => {
  const [stoneImages, setStoneImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [Data, setData] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("http://localhost:8081/get-all-dp");
        const data = await response.json();

        if (response.ok) {
          setStoneImages(data);
          console.log("Stone h", data);

          // Wait for 2 seconds before starting image download
          setTimeout(() => {
            // Code to download images here
            console.log("Downloading images after 2 seconds...");
          }, 2000);
        } else {
          console.error(`Failed to fetch images. Status: ${response.status}`);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching images:", error);
        setLoading(false);
      }
    };
    -fetchImages();
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8081/get-all");
        const data = await response.json();

        if (response.ok) {
          setData(data);
          console.log("Stone Data", data);
        } else {
          console.error(`Failed to fetch images. Status: ${response.status}`);
        }

        //setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const StoneDataLength = Data.length;
  const productsData = Data; // Use Data directly instead of creating an empty array
  const itemsPerPage = 14;

  console.log("Length:", StoneDataLength);

  console.log("ImageStateCheck", stoneImages);
  console.log("DataStateCheck", Data);

  const [currentPage, setCurrentPage] = useState(1);

  // Calculate the index range for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Get the products to display for the current page
  const currentProducts = productsData.slice(startIndex, endIndex);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };
  //  console.log("data[index]:", Data[1].id);
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <SideBar />
        <Grid container>
          <Grid item xs={12}>
            {/* Full-width Navbar */}
            <Navbar />
          </Grid>
          <Grid item xs={12} style={{ textAlign: "right" }}>
            {/* Right-aligned DashboardBar */}
            <DashboardBar />
          </Grid>
          <Grid container spacing={3}>
            {currentProducts.map((_, index) => (
              <Grid key={index} item m={2} mr={3}>
                {stoneImages[index] && Data[index] && (
                  <Link
                    to={"/productdetails"}
                    state={Data[index].id}
                    style={{ textDecoration: "none", color: "black" }}
                  >
                    <ProductCard
                      id={Data[index].id}
                      title={Data[index].name}
                      price={Data[index].price}
                      country={Data[index].country}
                      imgUrl={`data:image/png;base64,${stoneImages[index].imageData}`}
                    />
                  </Link>
                )}
              </Grid>
            ))}
          </Grid>

          <Grid
            item
            justifyContent={"center"}
            display={"flex"}
            alignContent={"center"}
            style={{ textAlign: "center" }}
            xs={12}
            mb={5}
          >
            <Pagination
              count={Math.ceil(productsData.length / itemsPerPage)}
              page={currentPage}
              onChange={handlePageChange}
              variant="outlined"
              color="primary"
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default Dashboard;
