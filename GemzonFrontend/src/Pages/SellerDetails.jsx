import { useEffect, useState } from "react";
import { Divider, Grid, Stack, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";

import backgroundImage from "../assets/Gems/LandingPageImage.jpg";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import CountrySelect from "../components/Country";
import { Box } from "@mui/material";

const SellerDetails = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const bgImageStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh", // Full height of the viewport
    width: "100vw", // Full width of the viewport
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
  const StyledButton = {
    bgcolor: "#CCCCCC",
    borderRadius: "13px",
    color: "black",
    "&:hover": { backgroundColor: "grey" },
    marginTop: 2, // Adjust the margin as needed
  };

  const onSubmit = async (data) => {
    console.log("form data: ", data);
    navigate("/dashboard");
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
          <Box m={3} mr={5} justifyContent={"center"} gap={3}>
            <Typography
              variant="h3"
              color="initial"
              fontWeight={"bold"}
              textAlign={"center"}
            >
              Register
            </Typography>
            <Typography
              variant="h6"
              textAlign={"center"}
              color="initial"
              display={"block"}
              mb={2}
              letterSpacing={3}
            >
              Just one more step!
            </Typography>
            <Stack spacing={2}>
              <Controller
                name="CompanyRegNo"
                control={control}
                defaultValue=""
                rules={{
                  required: "Registration Number is required",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Invalid input. Only numbers are allowed.",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    id="CompanyRegNo"
                    label="Company Reg No."
                    autoComplete="Company Reg No."
                    error={Boolean(errors.CompanyRegNo)}
                    helperText={errors.CompanyRegNo?.message}
                  />
                )}
              />
              <Controller
                name="CompanyName"
                control={control}
                defaultValue=""
                rules={{
                  required: "Company Name is required",
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    label="Company Name"
                    autoComplete="Company Name"
                    error={Boolean(errors.CompanyName)}
                    helperText={errors.CompanyName?.message}
                  />
                )}
              />
              <Controller
                name="CompanyAddress"
                control={control}
                defaultValue=""
                rules={{
                  required: "Company Address is required",
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    label="Company Address"
                    autoComplete="Company Address"
                    error={Boolean(errors.CompanyAddress)}
                    helperText={errors.CompanyAddress?.message}
                  />
                )}
              />
              <CountrySelect />
            </Stack>
            <Stack spacing={2} mt={3}>
              <Button sx={StyledButton} onClick={handleSubmit(onSubmit)}>
                Register
              </Button>

              <Box mt={3}>
                <Typography
                  variant="subtitle2"
                  color="initial"
                  textAlign={"center"}
                >
                  Already have a account?
                </Typography>
                <Typography
                  variant="subtitle2"
                  color="initial"
                  textAlign={"center"}
                  fontWeight={"bold"}
                  sx={{ "&:hover": { cursor: "pointer", color: "red" } }}
                >
                  <Link to="/login">Login in</Link>
                </Typography>
              </Box>
            </Stack>
          </Box>
          <Divider orientation="vertical" flexItem>
            OR
          </Divider>
          <Box
            maxWidth={300}
            m={3}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Grid container columns={1} justifyContent={"center"}>
              <Typography variant="h5" color="initial" textAlign={"center"}>
                Register With
              </Typography>
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2 }}
                startIcon={<FacebookIcon />}
              >
                Login with Facebook
              </Button>
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2 }}
                color="secondary"
                startIcon={<LinkedInIcon />}
              >
                Login with LinkedIn
              </Button>
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2 }}
                color="error"
                startIcon={<GoogleIcon />}
              >
                Login with Google
              </Button>
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SellerDetails;
