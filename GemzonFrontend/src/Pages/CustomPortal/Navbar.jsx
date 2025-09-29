import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Grid,
  Button,
  Stack,
} from "@mui/material";
import GemzonLogo from "../../assets/OtherImages/GemzonLogo.jpeg";
import UpAirport from "../../assets/OtherImages/UpAirport.png";
import { Add, AddIcCallOutlined, PlusOneRounded } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ background: "transparent" }}>
      <Toolbar>
        {/* Logo on the left */}
        <img
          src={GemzonLogo}
          alt="Gemzon Logo"
          style={{ width: 40, marginRight: 10, borderRadius: 100 }}
        />

        {/* Title */}
        <Typography
          variant="h6"
          component="div"
          color="primary"
          sx={{ flexGrow: 1 }}
        >
          Gemzon
        </Typography>

        {/* Navigation Links on the right */}
        <Box>
          <Grid
            container
            spacing={2}
            gap={10}
            sx={{ display: { xs: "none", md: "flex" } }}
            alignItems={"center"}
          >
            <Grid item>
              <Link to={"/customAuthorizationstatus"}>
                <Typography
                  variant="subtitle1"
                  letterSpacing={2}
                  color="white"
                  border={1}
                  borderRadius={3}
                  padding={1}
                  bgcolor={"#824C9A"}
                >
                  Authorization status
                </Typography>
              </Link>
            </Grid>
            <Grid
              item
              sx={{
                "&:hover": {
                  cursor: "pointer",
                },
              }}
            >
              <Typography
                variant="subtitle1"
                letterSpacing={2}
                color="primary"
                borderBottom={1}
                borderColor={"Lightgray"}
              >
                Custom clearance
              </Typography>
            </Grid>
            <Grid item sx={{ "&:hover": { cursor: "pointer" } }}>
              <Typography
                variant="subtitle1"
                letterSpacing={2}
                color="primary"
                borderBottom={1}
                borderColor={"Lightgray"}
              >
                Transaction history
              </Typography>
            </Grid>
            <Grid item sx={{ "&:hover": { cursor: "pointer" } }}>
              <Link to={"/Customnewregistration"}>
                <Typography
                  variant="subtitle1"
                  letterSpacing={2}
                  color="primary"
                  borderBottom={1}
                  borderColor={"Lightgray"}
                  alignItems={"center"}
                  display={"flex"}
                  gap={1}
                >
                  New Registration
                  <Add></Add>
                </Typography>
              </Link>
            </Grid>
          </Grid>

          <Button
            variant="contained"
            sx={{ display: { md: "none", xs: "flex" } }}
          >
            More
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
