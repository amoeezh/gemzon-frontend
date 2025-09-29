import { Box, Button, Grid } from "@mui/material";
import React from "react";
import SortIcon from "@mui/icons-material/Sort";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import TemporaryDrawer from "../components/FilterBar/TemporaryDrawer";
const DashboardBar = () => {
  return (
    <div>
      {" "}
      <Box sx={{ flexGrow: 1, m: 2 }}>
        <Grid container spacing={2} justifyContent={"flex-end"}>
          <Grid item>
            <Button
              variant="contained"
              size="large"
              // onClick={handleSubmitMakeCV}
              startIcon={<SortIcon />}
            >
              Sorting
            </Button>
          </Grid>
          <Grid item>
            <TemporaryDrawer />
            {/* <Button
              variant="contained"
              color="success"
              size="large"
              component="span"
              startIcon={<FilterAltIcon />}
            >
              Filter
            </Button> */}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default DashboardBar;
