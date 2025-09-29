import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Slider from "@mui/material/Slider";
import MuiInput from "@mui/material/Input";
import Tooltip from "@mui/material/Tooltip";

const blue = {
  100: "#DAECFF",
  200: "#80BFFF",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
};

const grey = {
  50: "#F3F6F9",
  100: "#E7EBF0",
  200: "#E0E3E7",
  300: "#CDD2D7",
  400: "#B2BAC2",
  500: "#A0AAB4",
  600: "#6F7E8C",
  700: "#3E5060",
  800: "#2D3843",
  900: "#1A2027",
};

const Input = styled(MuiInput)(
  ({ theme }) => `
    width: 60px;
    font-family: IBM Plex Sans, sans-serif;
    font-size: 0.8rem;
    font-weight: 400;
    line-height: 1;
    padding: 2px 12px;
    border-radius: 2px;
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
    background: ${theme.palette.mode === "dark" ? grey[900] : "#F2F2F2"};
   
    
    
    outline: 0;
    border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
   
   
   
    box-shadow: 0px 1px 1px ${
      theme.palette.mode === "dark" ? grey[100] : grey[0]
    };
  
    &:hover {
      border-color: ${grey[300]};
    }
  
    &:focus {
      border-color: ${blue[400]};
      box-shadow: 0 0 0 3px ${
        theme.palette.mode === "dark" ? blue[500] : blue[200]
      };
    }
  
    // firefox
    &:focus-visible {
      outline: 0;
   
      /* Hide spinner buttons in number input */
      input[type='number']::-webkit-inner-spin-button,
      input[type='number']::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }


    
  `
);

// Apply the styles from PrettoSlider to your Slider component
const PrettoSlider = styled(Slider)(({ theme }) => ({
  color: "#824C9A",
  height: 6,
  "& .MuiSlider-track": {
    border: "none",
  },
  "& .MuiSlider-thumb": {
    height: 14,
    width: 14,
    backgroundColor: "#fff",
    border: "4px solid currentColor",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "inherit",
    },
    "&:before": {
      display: "none",
    },
  },
  "& .MuiSlider-valueLabel": {
    lineHeight: 1.2,
    fontSize: 12,
    background: "unset",
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: "50% 50% 50% 0",
    backgroundColor: "#824C9A",
    transformOrigin: "bottom left",
    transform: "translate(50%, -100%) rotate(-45deg) scale(0)",
    "&:before": { display: "none" },
    "&.MuiSlider-valueLabelOpen": {
      transform: "translate(50%, -100%) rotate(-45deg) scale(1)",
    },
    "& > *": {
      transform: "rotate(45deg)",
    },
  },
}));

export default function RangeSlider() {
  const [value, setValue] = React.useState([30, 70]); // An array for min and max values

  const handleSliderChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleInputChange = (event, index) => {
    const newValue = event.target.value === "" ? 0 : Number(event.target.value);
    const updatedValue = [...value];
    updatedValue[index] = newValue;
    setValue(updatedValue);
  };

  const handleBlur = (index) => {
    const updatedValue = [...value];
    if (updatedValue[index] < 0) {
      updatedValue[index] = 0;
    } else if (updatedValue[index] > 100) {
      updatedValue[index] = 100;
    }
    setValue(updatedValue);
  };

  return (
    <Box sx={{ width: 230, position: "relative" }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12}>
          <PrettoSlider
            value={value}
            onChange={handleSliderChange}
            aria-labelledby="input-slider"
            valueLabelDisplay="auto"
            valueLabelFormat={(value, index) =>
              index === 0 ? value : `${value}`
            } // Display min-max values
            sx={{ padding: 0 }}
          />
        </Grid>
        <Grid item xs={2}>
          <Input
            value={value[0]}
            size="small"
            onChange={(event) => handleInputChange(event, 0)}
            onBlur={() => handleBlur(0)}
            inputProps={{
              step: 10,
              min: 0,
              max: value[1] - 1, // Ensure that min value is less than max value
              type: "number",
              "aria-labelledby": "input-slider",
            }}
          />
        </Grid>
        <Grid
          item
          xs={8}
          style={{ position: "absolute", bottom: "3px", right: -10 }}
          className="maxValueElement"
        >
          <Input
            value={value[1]}
            size="small"
            onChange={(event) => handleInputChange(event, 1)}
            onBlur={() => handleBlur(1)}
            inputProps={{
              step: 10,
              min: value[0] + 1, // Ensure that max value is greater than min value
              max: 100,
              type: "number",
              "aria-labelledby": "input-slider",
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
