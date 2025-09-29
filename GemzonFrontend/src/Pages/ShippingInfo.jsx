import { Box, Button, Grid, Stack, Typography, TextField } from "@mui/material";
import SideBar from "../components/SideBar";
import Navbar from "../components/NavBar";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import OrderSummary from "../components/OrderSummary";
import Checkbox from "@mui/material/Checkbox";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";
import OrderSummaryProducts from "../components/OrderSummaryProducts";
import { useNavigate } from "react-router-dom";
import { getToken } from "../AuthUser";

const ShippingInfo = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // const onSubmit = (data) => {
  //   console.log(data);
  // };
  const [Data, setData] = useState([]);
  const headerInfo = getToken();
  useEffect(() => {
    const headerInfo = getToken();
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
  const onSubmit = async (data) => {
    console.log("hi", data);
    try {
      // Make a POST request using Axios
      const response = await axios.post(
        "http://localhost:8081/add-shipping",
        { data },
        {
          headers: {
            Authorization: "Bearer " + headerInfo,
          },
        }
      );

      // Handle the response as needed
      console.log("POST request successful:", response.data);
      navigate("/paymentinfo");
    } catch (error) {
      // Handle errors if any
      console.error("Error making POST request:", error);
    }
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
              <Stack gap={1} component="form" onSubmit={handleSubmit(onSubmit)}>
                <Typography variant="h4" color="primary" fontWeight={"bold"}>
                  Shipping info
                </Typography>

                {/* First Name */}
                <Controller
                  name="firstName"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "First Name is required",
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="firstName"
                      label="First Name"
                      error={Boolean(errors.firstName)}
                      helperText={errors.firstName?.message}
                    />
                  )}
                />

                {/* Last Name */}
                <Controller
                  name="lastName"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Last Name is required",
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="lastName"
                      label="Last Name"
                      error={Boolean(errors.lastName)}
                      helperText={errors.lastName?.message}
                    />
                  )}
                />

                {/* Complete Address */}
                <Controller
                  name="completeAddress"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Complete Address is required",
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="completeAddress"
                      label="Complete Address"
                      error={Boolean(errors.completeAddress)}
                      helperText={errors.completeAddress?.message}
                    />
                  )}
                />

                {/* City */}
                <Controller
                  name="city"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "City is required",
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="city"
                      label="City"
                      error={Boolean(errors.city)}
                      helperText={errors.city?.message}
                    />
                  )}
                />
                <Stack direction={"row"} gap={2}>
                  {/* State */}
                  <Controller
                    name="state"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "State is required",
                    }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        margin="normal"
                        fullWidth
                        id="state"
                        label="State"
                        error={Boolean(errors.state)}
                        helperText={errors.state?.message}
                      />
                    )}
                  />

                  {/* Zip Code */}
                  <Controller
                    name="zipCode"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Zip Code is required",
                    }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        margin="normal"
                        fullWidth
                        id="zipCode"
                        label="Zip Code"
                        error={Boolean(errors.zipCode)}
                        helperText={errors.zipCode?.message}
                      />
                    )}
                  />
                </Stack>

                <Stack direction={"row"} alignItems={"center"}>
                  <Checkbox />
                  <Typography variant="body1" color="initial">
                    Save this as my billing address
                  </Typography>
                </Stack>

                <Typography variant="h4" color="primary" fontWeight={"bold"}>
                  Contact Info
                </Typography>

                {/* Email Address */}
                <Controller
                  name="email"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                      message: "Invalid email address",
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="email"
                      label="Email Address"
                      error={Boolean(errors.email)}
                      helperText={errors.email?.message}
                    />
                  )}
                />

                {/* Phone Number */}
                <Controller
                  name="phoneNo"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Phone Number is required",
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="phoneNo"
                      label="Phone Number"
                      error={Boolean(errors.phoneNo)}
                      helperText={errors.phoneNo?.message}
                    />
                  )}
                />

                <Button type="submit" variant="contained">
                  Continue to payment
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

export default ShippingInfo;
