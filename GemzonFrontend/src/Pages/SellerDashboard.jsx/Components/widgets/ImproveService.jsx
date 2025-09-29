import {
  Avatar,
  Divider,
  Paper,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import React from "react";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import EditIcon from "@mui/icons-material/Edit";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import Image from "../../../../assets/Gems/Image2.jpg";
import ArrowRightAltRoundedIcon from "@mui/icons-material/ArrowRightAltRounded";
const UserProfile = () => {
  return (
    <>
      <Paper elevation={7}>
        <Stack textAlign={"center"} alignItems={"center"} gap={1} p={3}>
          <AnalyticsIcon />
          <Typography variant="h6" color="initial">
            Improve your Service!
          </Typography>
          <Typography variant="body1" color="gray">
            Improve your service by watching our tutorials!
          </Typography>
        </Stack>
        <Divider variant="middle" />

        <Stack m={2}>
          <Typography variant="h6" color="initial" textAlign={"center"}>
            Top seen tutorials
          </Typography>
          <img
            src={Image}
            alt="img here"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "10px",
            }}
          />
          <Typography variant="h6" color="initial">
            How to rank product
          </Typography>
          <Typography variant="body1" color="gray">
            Learn how to rank your product at the top by watching this tutorial.
          </Typography>
          <Button
            variant="text"
            color="primary"
            endIcon={<ArrowRightAltRoundedIcon />}
          >
            View More
          </Button>
        </Stack>
      </Paper>
    </>
  );
};

export default UserProfile;
