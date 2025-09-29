import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import CancelIcon from "@mui/icons-material/Cancel";
import CheckboxListContainer from "../FilterBar/CheckboxListContainer";
import DoubleThumbSlider from "../FilterBar/DoubleThumbSlider";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
export default function TemporaryDrawer() {
  const [state, setState] = React.useState({
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const handleCancelClick = (anchor) => {
    setState({ ...state, [anchor]: false });
  };

  const list = (anchor) => (
    <Box
      sx={{
        width: anchor === "right" ? 300 : 300,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflowX: "hidden",
      }}
      role="presentation"
    >
      <Box
        sx={{
          m: 3,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",

          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          color="textPrimary"
          fontWeight="Medium"
          sx={{
            marginRight: 1,
            marginLeft: 2.5,
            fontFamily: "Poppins, sans-serif",
            fontSize: "h5.fontSize",
          }}
        >
          Filters
        </Typography>
        <Link
          component="button"
          variant="body2"
          onClick={() => {
            console.info("I'm a button.");
          }}
          sx={{
            color: "red",
            paddingTop: "0.5vh",
            marginRight: "auto",
            marginLeft: "none",
            fontFamily: "Poppins, sans-serif",
            fontWeight: "medium",
          }}
        >
          Reset
        </Link>
        <CancelIcon
          fontSize="medium"
          onClick={() => handleCancelClick(anchor)}
          sx={{
            marginRight: 2,
          }}
        />
      </Box>

      <Box
        sx={{
          m: 1,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 3,
          marginLeft: 4,
          marginRight: 2,
        }}
      >
        <Grid container spacing={2}>
          {/* ... Rest of your content ... */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: "medium",
              }}
            >
              Price, $
            </Typography>
          </Grid>

          <Grid item xs={12} md={12}>
            <DoubleThumbSlider />
          </Grid>
        </Grid>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 3,
          marginLeft: 5,
          marginRight: 3,
          marginTop: 1,
        }}
      >
        <Grid container spacing={2}>
          {/* ... Rest of your content ... */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: "medium",
              }}
            >
              Weight ct
            </Typography>
          </Grid>

          <Grid item xs={12} md={12}>
            <DoubleThumbSlider />
          </Grid>
        </Grid>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 3,
          marginLeft: 4,
          marginRight: 2,
        }}
      >
        <Grid container>
          <List
            sx={{
              fontFamily: "Poppins, sans-serif",

              fontSize: "h6.fontSize",
            }}
          >
            <CheckboxListContainer />
          </List>
        </Grid>
      </Box>
    </Box>
  );

  return (
    <div>
      {["right"].map((anchor) => (
        <React.Fragment key={anchor}>
          <Button
            onClick={toggleDrawer(anchor, true)}
            variant="contained"
            color="success"
            size="large"
            startIcon={<FilterAltIcon />}
          >
            Filter
          </Button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
