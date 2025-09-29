import { Avatar, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import EditIcon from "@mui/icons-material/Edit";
const UserProfile = () => {
  return (
    <>
      <Paper elevation={7}>
        <Stack textAlign={"center"} alignItems={"center"} gap={1} p={3}>
          <Avatar></Avatar>
          <Typography variant="body1" color="initial">
            User Name
          </Typography>
          <Stack direction={"row"} alignItems={"center"}>
            <FmdGoodIcon />
            <Typography variant="body1" color="initial">
              Pakistan
            </Typography>
          </Stack>
          <Stack
            direction={"row"}
            alignItems={"center"}
            border={1}
            borderRadius={5}
            borderColor={"gray"}
            p={1}
            sx={{ backgroundColor: "#EEF2FD" }}
            gap={2}
          >
            <Typography variant="body1" color="#A3BEF8">
              Edit Profile
            </Typography>
            <EditIcon sx={{ color: "#A3BEF8" }} />
          </Stack>
        </Stack>
        <Stack direction={"row"} justifyContent={"space-between"} m={1}>
          <Typography variant="body1" color="initial">
            Fullfilment Time:
          </Typography>
          <Typography variant="body1" color="initial">
            90%
          </Typography>
        </Stack>
        <Stack direction={"row"} justifyContent={"space-between"} m={1}>
          <Typography variant="body1" color="initial">
            Delivery Time:
          </Typography>
          <Typography variant="body1" color="initial">
            98%
          </Typography>
        </Stack>
        <Stack direction={"row"} justifyContent={"space-between"} m={1}>
          <Typography variant="body1" color="initial">
            Order Completed:
          </Typography>
          <Typography variant="body1" color="initial">
            100%
          </Typography>
        </Stack>
      </Paper>
    </>
  );
};

export default UserProfile;
