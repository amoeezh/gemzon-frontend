import React from "react";
import Stepper from "../../components/SellingSideBox";
import { Box, Grid, Stack, Typography } from "@mui/material";

const PublishProductUpBar = () => {
  return (
    <Box
      border={1}
      padding={2}
      borderRadius={3}
      boxShadow={2}
      borderColor={"lightgray"}
      maxWidth={2100}
      m={3}
    >
      <Stack gap={2} textAlign={"center"}>
        <Typography variant="h5" color="primary">
          Sell your Gems With 4 Easy & Simple Steps!
        </Typography>
        <Typography variant="body1" color="initial">
          It's free and take less then a minute
        </Typography>
        <Stepper></Stepper>
      </Stack>
    </Box>
  );
};

export default PublishProductUpBar;
