import React from "react";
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
import backgroundImage from "../assets/Gems/LandingPageImage.jpg";
import LockLogo from "../assets/OtherImages/Tick.png";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Link } from "react-router-dom";
const OrderPlaced = () => {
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
              letterSpacing={3}
            >
              Order Placed!
            </Typography>
            <Typography
              variant="h6"
              textAlign={"center"}
              color="initial"
              display={"block"}
              mb={2}
              mt={3}
              letterSpacing={3}
            >
              Your order has been placed, you will get more details via email.
            </Typography>

            <Divider sx={{ marginTop: "30px" }}></Divider>
            <Typography variant="h6" color="initial" mt={1}>
              Keep Shopping! <Link to="/dashboard">Get back to Home</Link>
            </Typography>
          </Box>
        </Box> 
      </Box>
    </>
  );
};

export default OrderPlaced;
