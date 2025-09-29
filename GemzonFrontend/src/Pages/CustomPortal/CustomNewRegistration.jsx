import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import Navbar from "./Navbar";
import Mobile from "../../assets/OtherImages/MobileNew.png";
import CountrySelect from "../../components/Country";

const CustomNewRegistration = () => {
  return (
    <>
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        <Typography
          variant="h5"
          color="primary"
          letterSpacing={3}
          fontWeight={500} // Use 200 for boldness
          textAlign="center"
          mt={5}
        >
          New Registration
        </Typography>

        <Grid
          container
          justifyContent="center"
          alignItems="center"
          style={{ flex: 1 }}
          gap={50}
          padding={5}
          m={3}
        >
          <Grid item flex={7} padding={5} m={3} boxShadow={5} borderRadius={2}>
            <Stack gap={4}>
              <FormControl>
                <FormLabel id="demo-row-radio-buttons-group-label">
                  User Type
                </FormLabel>
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                >
                  <FormControlLabel
                    value="Buyer"
                    control={<Radio />}
                    label="Buyer"
                  />
                  <FormControlLabel
                    value="Seller"
                    control={<Radio />}
                    label="Seller"
                  />
                  <FormControlLabel
                    value="WholeSeller"
                    control={<Radio />}
                    label="Whole Seller"
                  />
                </RadioGroup>
              </FormControl>
              <Stack direction={"row"} gap={2}>
                <TextField label="First Name" fullWidth />
                <TextField label="Last Name" fullWidth />
              </Stack>
              <Stack direction={"row"} gap={2}>
                <TextField label="Phone No" fullWidth />
                <TextField label="Email ID" fullWidth />
              </Stack>
              <Stack direction={"row"} gap={2}>
                <TextField label="City" fullWidth />
                <TextField label="Postal Code" fullWidth />
              </Stack>
              <CountrySelect></CountrySelect>
              <TextField label="Enter Password" fullWidth />
              <TextField label="Re-enter password" fullWidth />
              <Button color="primary" variant="contained">
                Register
              </Button>
            </Stack>
          </Grid>
          <Grid
            item
            className="Right section"
            flex={3}
            display={{ xs: "none", md: "flex" }}
            sx={{
              height: "50vh",
              width: "50vw",
              backgroundImage: `url(${Mobile})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
            }}
          ></Grid>
        </Grid>
      </Box>
    </>
  );
};

export default CustomNewRegistration;
