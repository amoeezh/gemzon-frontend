import { Typography } from "@mui/material";
import React from "react";
import Button from "@mui/material/Button";

// Import your background image
import backgroundImage from "../assets/Gems/LandingPageImage.jpg";
import { Link, useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
const LandingPage = () => {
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
    bgcolor: "#E7E7E7",
    borderRadius: "16px",
    color: "black",
    "&:hover": { backgroundColor: "grey" },
    marginTop: 2, // Adjust the margin as needed
  };

  return (
    <Box sx={bgImageStyle}>
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          backdropFilter: "blur(10px)",
          padding: 5,
          maxWidth: 900,
          borderRadius: 16,
          border: 1,
          position: "relative", // Added to make positioning easier
        }}
      >
        <Typography
          variant="h3"
          color="initial"
          textAlign={"center"}
          mb={2}
          mt={3}
        >
          DISCOVER THE MAGIC OF GEMZON
        </Typography>
        <Box maxWidth={600} display={"flex"} justifyContent={"center"} ml={10}>
          <Typography variant="h6" color="initial" textAlign={"center"} mb={3}>
            Discover the allure of nature's treasures at our gemstone store.
            Each exquisite gem is a masterpiece of color and brilliance, waiting
            to adorn your life with elegance and charm. Elevate your style with
            our handpicked selection of gemstones, where beauty meets
            authenticity
          </Typography>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignContent={"center"}
          mt={9}
        >
          <Button
            variant="contained"
            size="large"
            sx={{
              ...StyledButton,
              position: "absolute",
              left: "15%",
              padding: "15px",
              paddingLeft: "50px",
              paddingRight: "50px",
            }}
            onClick={(e) => navigate("/login")}
          >
            Login
          </Button>
          <Button
            variant="contained"
            size="large"
            sx={{
              ...StyledButton,
              position: "absolute",
              left: "35%",
              padding: "15px",
              paddingLeft: "50px",
              paddingRight: "50px",
            }}
            onClick={(e) => navigate("/registration")}
          >
            Registration
          </Button>
          <Button
            variant="contained"
            size="large"
            sx={{
              ...StyledButton,
              position: "absolute",
              left: "63%",
              padding: "15px",
              paddingLeft: "50px",
              paddingRight: "50px",
            }}
            onClick={(e) => navigate("/dashboard")}
          >
            Explore
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default LandingPage;
