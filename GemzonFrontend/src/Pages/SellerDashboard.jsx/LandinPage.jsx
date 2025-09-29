import React from "react";
import NavBar from "./NavBar";
import SideBar from "./SideBar";
import { Box, Grid, Stack } from "@mui/material";
import Widgets from "./Components/widgets/Widget";
import Chart from "./Components/widgets/chart/Chart";
import UserProfile from "./UserProfile";
import SellerTable from "./SellerTable";
import ImproveService from "./Components/widgets/ImproveService";

const LandinPage = () => {
  return (
    <>
      <Box display={"flex"}>
        <SideBar></SideBar>
        <Grid container>
          <Grid item xs={12}>
            <NavBar></NavBar>
          </Grid>
          <Grid item m={5} xs={12}>
            <Stack
              direction={"row"}
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
              gap={10}
            >
              <Widgets type="AvgEarnings" />
              <Widgets type="PendingOrder" />
              <Widgets type="Totalearnings" />
              <Widgets type="Balance" />
            </Stack>
            <Grid container gap={2} mt={3} justifyContent={"space-between"}>
              <Grid item xs={8.9}>
                <Stack gap={2}>
                  <Chart
                    aspectRatio={3 / 1}
                    title={"Last 6 Months (Revenue)"}
                  />
                  <Box boxShadow={7}>
                    <SellerTable></SellerTable>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={2.65} display={"flex"}>
                <Stack gap={4} maxHeight={"100%"}>
                  <UserProfile></UserProfile>
                  <ImproveService></ImproveService>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default LandinPage;
