import { Box, Button, Checkbox, Grid, Stack, Typography } from "@mui/material";
import Navbar from "../components/NavBar";
import SideBar from "../components/SideBar";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import OrderSummaryProducts from "../components/OrderSummaryProducts";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getToken } from "../AuthUser";

const StyledButton = {
  bgcolor: "#CCCCCC",
  borderRadius: "13px",
  color: "black",
  "&:hover": { backgroundColor: "grey" },
  marginTop: 2,
};

const Cart = () => {
  const Navigate = useNavigate();
  const [Data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const headerInfo = getToken();
      console.log("token:", headerInfo);
      try {
        const response = await axios.get(
          "http://localhost:8081/get-cart",

          {
            headers: {
              Authorization: "Bearer " + headerInfo,
            },
          }
        );
        console.log("Data from the server:", response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Function to convert price to integer
  const convertPriceToInt = (price) => {
    return parseInt(price.replace(/\D/g, ""), 10) || 0; // Remove non-numeric characters
  };

  // Function to calculate total price
  const calculateTotalPrice = () => {
    const totalSum = Data.reduce((sum, item) => {
      return sum + convertPriceToInt(item.price);
    }, 0);

    return totalSum.toFixed(2); // Format the total to two decimal places
  };
  const handleCheckout = () => {
    Navigate("/Shippinginfo");
  };
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <SideBar />
        <Grid container>
          <Grid item xs={12}>
            {/* Full-width Navbar */}
            <Navbar />
          </Grid>

          {/* Navbar */}
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            width={"100%"}
            m={5}
            mt={2}
          >
            <Box>
              <Stack>
                <Button
                  variant="text"
                  startIcon={<ReplyRoundedIcon />}
                  sx={{ display: "flex", justifyContent: "flex-start" }}
                  color="secondary"
                >
                  Back
                </Button>
              </Stack>
            </Box>
          </Box>
          <Grid
            container
            sx={{ display: "flex", justifyContent: "space-between" }}
            gap={10}
          >
            <Grid item ml={5} className="Left section" sx={{ flex: 2 }}>
              <Stack gap={3}>
                <Typography variant="h4" color="primary" fontWeight={"bold"}>
                  Shopping Cart
                </Typography>

                {Array.isArray(Data) &&
                  Data.map((item, index) => (
                    <OrderSummaryProducts
                      key={item?.id}
                      id={item?.id || 1}
                      title={item?.title || "Default Title"}
                      price={item?.price || "$709"}
                      color={item?.color || "red"}
                      country={item?.country || "Bangladesh"}
                    />
                  ))}

                <Button variant="contained" onClick={handleCheckout}>
                  Check out
                </Button>
              </Stack>
            </Grid>
            <Grid item className="right section" sx={{ flex: 1 }}>
              <Box
                m={2}
                border={1}
                borderColor={"Lightgray"}
                padding={2}
                boxShadow={3}
                borderRadius={1}
              >
                <Stack gap={1}>
                  <Typography variant="body1" color="initial">
                    Subtotal (2 items): ${calculateTotalPrice()}
                  </Typography>
                  <Stack direction={"row"} alignItems={"center"} mb={3}>
                    <Checkbox />
                    <Typography variant="body1" color="initial">
                      Save this as my billing address
                    </Typography>
                  </Stack>
                  <Button variant="contained" color="secondary">
                    Update Cart
                  </Button>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default Cart;
