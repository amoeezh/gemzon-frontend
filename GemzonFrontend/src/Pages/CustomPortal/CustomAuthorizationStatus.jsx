import { useState } from "react";
import { Box, Grid, Typography, TextField, Stack, Button } from "@mui/material";
import Navbar from "./Navbar";
import UpAiport from "../../assets/OtherImages/UpAirport.png";
import Mobile from "../../assets/OtherImages/MobileNew.png";
import SwipeRightIcon from "@mui/icons-material/SwipeRight";

const CustomAuthorizationStatus = () => {
  // State to store user details
  const [userDetails, setUserDetails] = useState(null);

  // Function to handle "Check" button click
  const handleCheckButtonClick = async () => {
    // Perform the API request to fetch user details based on the entered registration number
    // Example API call:
    // const response = await fetch(`YOUR_API_ENDPOINT/${registrationNumber}`);
    // const data = await response.json();
    // setUserDetails(data);

    // Dummy data for testing (replace with actual API call)
    setUserDetails({
      picture: "URL_TO_USER_IMAGE",
      type: "seller",
      name: "John Doe",
      passportNumber: "ABC123",
      gemDetails: {
        name: "Diamond",
        karat: "2",
        color: "White",
        price: "$1000",
      },
    });
  };

  return (
    <>
      <Box
        style={{
          height: "100vh",
          backgroundImage: `url(${UpAiport})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        <Grid
          container 
          justifyContent="center"
          alignItems="center"
          style={{ flex: 1 }}
          gap={50}
        >
          <Grid item flex={7} ml={5} className="Left section">
            {userDetails ? (
              // Render user details if available
              <Stack
                gap={3}
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  backdropFilter: "blur(10px)",
                  padding: 5,
                  maxWidth: 600,
                }}
              >
                <Typography
                  variant="h4"
                  color="primary"
                  fontWeight={"bold"}
                  letterSpacing={2}
                >
                  User Details
                </Typography>
                {/* Display user details using Typography components */}
                <Typography variant="subtitle1">
                  Name: {userDetails.name}
                </Typography>
                <Typography variant="subtitle1">
                  Type: {userDetails.type}
                </Typography>
                <Typography variant="subtitle1">
                  Passport Number: {userDetails.passportNumber}
                </Typography>
                <Typography variant="h6" color="primary">
                  Gem Details
                </Typography>
                <Typography variant="subtitle1">
                  Name: {userDetails.gemDetails.name}
                </Typography>
                <Typography variant="subtitle1">
                  Karat: {userDetails.gemDetails.karat}
                </Typography>
                <Typography variant="subtitle1">
                  color: {userDetails.gemDetails.color}
                </Typography>
                <Typography variant="subtitle1">
                  price: {userDetails.gemDetails.price}
                </Typography>

                {/* Add more Typography components for other user details */}
              </Stack>
            ) : (
              // Render input form if user details are not available
              <Stack
                gap={3}
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  backdropFilter: "blur(10px)",
                  padding: 5,
                  maxWidth: 600,
                }}
              >
                <Typography
                  variant="h4"
                  color="initial"
                  fontWeight={"bold"}
                  letterSpacing={2}
                >
                  Check Authorization
                </Typography>
                <Typography variant="h6" color="initial">
                  Enter the registration below
                </Typography>
                <Stack
                  direction={"row"}
                  border={1}
                  borderRadius={2}
                  borderColor={"gray"}
                >
                  <TextField
                    id=""
                    label="Registration Number..."
                    fullWidth
                    sx={{ borderRadius: "0px" }}
                  />
                  <Button
                    variant="contained"
                    sx={{ borderRadius: "0" }}
                    endIcon={<SwipeRightIcon />}
                    onClick={handleCheckButtonClick}
                  >
                    Check
                  </Button>
                </Stack>
              </Stack>
            )}
          </Grid>

          <Grid
            item
            className="Right section"
            flex={3}
            display={{ xs: "none", md: "flex" }}
            sx={{
              height: "50vh",
              width: "50vw",
              backgroundImage: `url(${Mobile})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
            }}
          ></Grid>
        </Grid>
      </Box>
    </>
  );
};

export default CustomAuthorizationStatus;
