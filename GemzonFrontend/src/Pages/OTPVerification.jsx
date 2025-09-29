import React, { useState } from "react";
import backgroundImage from "../assets/Gems/LandingPageImage.jpg";
import LockLogo from "../assets/OtherImages/LockLogo.png";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const OTPVerification = () => {
  const navigate = useNavigate();
  const [OTP, setOTP] = useState(0);
  const {
    control,
    register,
    getValues,
    setValue,
    formState: { errors },
  } = useForm();
  const onVerify = async (data) => {
    setOTP((prevOTP) => {
      const newOTP = parseInt(
        data.otpDigit1 +
          data.otpDigit2 +
          data.otpDigit3 +
          data.otpDigit4 +
          data.otpDigit5 +
          data.otpDigit6
      );
      console.log("OTP", "?x=" + newOTP);

      // Now you can make the axios request here
      //   axios
      //     .post("http://192.168.18.58:8081/otp", "?x=" + newOTP)
      //     .then((response) => {
      //       console.log("Data posted successfully: ", response.data);
      //       // Redirect the user to "/dashboard" after successful sign-up
      //       navigate("/dashboard");
      //     })
      //     .catch((error) => {
      //       if (error.response) {
      //         console.error("Server error: ", error.response.data);
      //       } else if (error.request) {
      //         console.log("No response received: ", error.request);
      //       } else {
      //         console.error("Error setting up the request:", error.message);
      //       }
      //     });
      axios
        .post("http://localhost:8081/otp", null, {
          params: {
            x: newOTP,
          },
        })
        .then((response) => {
          console.log("Data posted successfully: ", response.data);
          // Redirect the user to "/dashboard" after successful sign-up
          navigate("/login");
        })
        .catch((error) => {
          if (error.response) {
            console.error("Server error: ", error.response.data);
          } else if (error.request) {
            console.log("No response received: ", error.request);
          } else {
            console.error("Error setting up the request:", error.message);
          }
        });
    });

    console.log("Entered data", data.otpDigit1);
  };

  //   const onVerify = async (data) => {
  //     console.log("Entered data", data.otpDigit1);
  //     setOTP((prevOTP) => {
  //       const newOTP = parseInt(
  //         data.otpDigit1 +
  //           data.otpDigit2 +
  //           data.otpDigit3 +
  //           data.otpDigit4 +
  //           data.otpDigit5 +
  //           data.otpDigit6
  //       );
  //       console.log("OTP", newOTP);
  //     });
  //     await axios
  //       .post("http://192.168.18.58:8081/signup", newOTP)
  //       .then((response) => {
  //         console.log("Data posted successfully: ", response.data);
  //         // Redirect the user to "/login" after successful sign-up
  //         navigate("/dashboard");
  //       })
  //       .catch((error) => {
  //         if (error.response) {
  //           console.error("Server error: ", error.response.data);
  //         } else if (error.request) {
  //           console.log("No response recieved: ", error.request);
  //         } else {
  //           console.error("Error setting up the request:", error.message);
  //         }
  //       });
  //   };

  const bgImageStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const StyledButton = {
    bgcolor: "#CCCCCC",
    borderRadius: "13px",
    color: "black",
    "&:hover": { backgroundColor: "grey" },
    marginTop: 4,
  };

  return (
    <>
      <Box sx={bgImageStyle}>
        <Box
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.5)",
            backdropFilter: "blur(10px)",
            padding: 5,
            maxWidth: 1200,
            borderRadius: 16,
            border: 1,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box m={2}>
            <Box display={"flex"} justifyContent={"center"} m={3}>
              <Avatar src={LockLogo} sx={{ width: 100, height: 100 }}></Avatar>
            </Box>
            <Typography
              variant="h4"
              color="initial"
              fontWeight={"bold"}
              textAlign={"center"}
            >
              OTP Verification
            </Typography>
            <Typography
              variant="h6"
              textAlign={"center"}
              color="initial"
              display={"block"}
              mb={2}
              letterSpacing={3}
            >
              Enter 6 digit verification code received on your Email ID
            </Typography>
            <Grid container display={"flex"} justifyContent={"space-between"}>
              <Grid item alignItems={"center"}>
                <Stack flexDirection={"row"} alignItems={"center"} gap={1}>
                  <Typography variant="button" color="initial">
                    Verification Code
                  </Typography>
                  <ErrorOutlineIcon />
                  <Typography variant="button" color="secondary">
                    2:23
                  </Typography>
                </Stack>
              </Grid>
              <Grid item>
                <Button varient="text" color="error">
                  Resend OTP
                </Button>
              </Grid>
            </Grid>
            <Box display={"flex"} justifyContent={"center"} mt={3}>
              <Stack
                display={"flex"}
                justifyContent={"space-between"}
                direction="row"
                gap={5}
              >
                {/* {[1, 2, 3, 4, 5, 6].map((digit) => (
                  <Controller
                    key={`otpDigit${digit}`}
                    name={`otpDigit${digit}`}
                    control={control}
                    defaultValue=""
                    rules={{ required: `Digit ${digit} is required` }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id={`otpDigit${digit}`}
                        variant="outlined"
                        sx={{ width: "50px" }}
                        value={getValues(`otpDigit${digit}`) || ""}
                        onChange={(e) =>
                          setValue(`otpDigit${digit}`, e.target.value)
                        }
                        error={Boolean(errors[`otpDigit${digit}`])}
                      />
                    )}
                  />
                ))} */}
                {[1, 2, 3, 4, 5, 6].map((digit) => (
                  <Controller
                    key={`otpDigit${digit}`}
                    name={`otpDigit${digit}`}
                    control={control}
                    defaultValue=""
                    rules={{ required: `Digit ${digit} is required` }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id={`otpDigit${digit}`}
                        variant="outlined"
                        sx={{ width: "50px" }}
                        value={getValues(`otpDigit${digit}`) || ""}
                        onChange={(e) => {
                          const inputValue = e.target.value;
                          const digitRegex = /^\d$/;

                          // Check if the input is a digit and within maxLength limit
                          if (
                            digitRegex.test(inputValue) &&
                            inputValue.length <= 1
                          ) {
                            setValue(`otpDigit${digit}`, inputValue);
                          }
                        }}
                        error={Boolean(errors[`otpDigit${digit}`])}
                        maxLength={1}
                      />
                    )}
                  />
                ))}
              </Stack>
            </Box>
            <Button
              sx={StyledButton}
              fullWidth
              variant="contained"
              onClick={() => onVerify(getValues())}
            >
              Verify
            </Button>
            <Divider sx={{ marginTop: "30px" }}></Divider>
            <Typography variant="h6" color="initial" mt={1}>
              Having Problems? <Link>Contact Us</Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default OTPVerification;
