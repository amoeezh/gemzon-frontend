import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import {
  Badge,
  Divider,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
} from "@mui/material";
import styled from "@emotion/styled";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import MailIcon from "@mui/icons-material/Mail";
import SearchBar from "../../components/SearchBar";
const IOSSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 2,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(16px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.mode === "dark" ? "#2ECA45" : "#65C466",
        opacity: 1,
        border: 0,
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#33cf4d",
      border: "6px solid #fff",
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color:
        theme.palette.mode === "light"
          ? theme.palette.grey[100]
          : theme.palette.grey[600],
    },
    "&.Mui-disabled + .MuiSwitch-track": {
      opacity: theme.palette.mode === "light" ? 0.7 : 0.3,
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 22,
    height: 22,
  },
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === "light" ? "#E9E9EA" : "#39393D",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
  },
}));

const NavBar = () => {
  return (
    <>
      <AppBar position="sticky" color="primary">
        <Toolbar>
          <Grid container justifyContent={"space-between"}>
            <Grid item>
              <Typography
                variant="h6"
                sx={{ display: { xs: "none", sm: "block" } }}
                letterSpacing={3}
              >
                Dashboard
              </Typography>
            </Grid>
            <Grid item>
              <Stack
                direction={"row"}
                gap={1}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <SearchBar></SearchBar>
                <Badge badgeContent={4} color="secondary">
                  <NotificationsNoneRoundedIcon color="white" />
                </Badge>
                <Divider
                  orientation="vertical"
                  variant="middle"
                  flexItem
                  sx={{
                    color: "white",
                    backgroundColor: "white",
                    marginRight: "10px",
                    marginLeft: "10px",
                  }}
                />
                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  gap={5}
                  border={1}
                  borderRadius={10}
                  borderColor={"lightgrey"}
                  padding={"3px 10px"}
                  pl={2}
                  sx={{ backgroundColor: "secondary.main" }}
                >
                  <Typography>Switch to seller</Typography>
                  <FormControlLabel control={<IOSSwitch defaultChecked />} />
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default NavBar;
