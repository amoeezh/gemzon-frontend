import SideBar from "../components/SideBar";
import { Box, Button, Grid, Stack, Typography, TextField } from "@mui/material";
import Navbar from "../components/NavBar";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import OrderSummary from "../components/OrderSummary";
import Checkbox from "@mui/material/Checkbox";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import OrderSummaryProducts from "../components/OrderSummaryProducts";
import { getToken } from "../AuthUser";

const PaymentInfo = () => {
  const headerInfo = getToken();
  const [Data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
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
  const handleNext = () => {
    navigate("/orderPlaced");
  };
  const navigate = useNavigate();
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
                  Payment Method
                </Typography>
                <Stack direction={"row"} display={"flex"} alignItems={"center"}>
                  <Checkbox></Checkbox>
                  <TextField label="Paypal" />
                </Stack>
                <Stack direction={"row"} display={"flex"} alignItems={"center"}>
                  <Checkbox></Checkbox>
                  <TextField label="Direct Payment" />
                </Stack>
                <Stack direction={"row"} display={"flex"} alignItems={"center"}>
                  <Checkbox></Checkbox>
                  <TextField label="Stripe" />
                </Stack>

                <Button
                  color="primary"
                  variant="contained"
                  onClick={handleNext}
                >
                  Place Order
                </Button>
              </Stack>
            </Grid>
            <Grid item className="right section" sx={{ flex: 1 }}>
              <Box
                border={1}
                padding={5}
                borderRadius={3}
                boxShadow={2}
                borderColor={"lightgray"}
                maxWidth={2100}
                m={5}
              >
                <Stack gap={2} display={"flex"}>
                  <Typography
                    variant="h5"
                    color="primary"
                    textAlign={"center"}
                    mb={5}
                  >
                    Order summary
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
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PaymentInfo;
