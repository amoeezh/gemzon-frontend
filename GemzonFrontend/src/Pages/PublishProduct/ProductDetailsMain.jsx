import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AutoCompleteGems from "../../components/AutoComplete";
import { useState } from "react";
import { DatePicker } from "@mui/x-date-pickers";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getToken } from "../../AuthUser";
const currencies = [
  {
    value: "price",
    label: "Price",
  },
  {
    value: "bid",
    label: "Bid",
  },
];

const ProductDetailsMain = () => {
  const headerInfo = getToken();
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState("price");
  const [selectedValue, setSelectedValue] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    color: "",
    description: "",
    operations: "",
    origin: "",
    shape: "",
    type: "",
    country: "",
    carat: 3,
    address: "",
    length: "",
    weight: "",
    width: "",
    height: "",
    price: "",
  });

  const handleSelectChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleNext = (event) => {
    console.log("Hi", formData);
    //navigate("/SellerUploadImages");
    event.preventDefault();
    axios
      .post("http://localhost:8081/list-gem", formData, {
        headers: {
          Authorization: "Bearer " + headerInfo,
        },
      })
      .then((response) => {
        console.log(response.data);
        navigate("/SellerUploadImages");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <Box
      border={1}
      padding={5}
      borderRadius={3}
      boxShadow={2}
      borderColor={"lightgray"}
      maxWidth={2100}
      m={3}
    >
      <Stack gap={2}>
        <Typography variant="h5" color="initial">
          Upload your basic information
        </Typography>
        <Typography variant="h5" color="initial">
          Select a category
        </Typography>
        <Stack justifyContent={"space-between"}>
          <FormControl>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
            >
              <FormControlLabel
                value="rough"
                control={<Radio />}
                label="Rough"
              />
              <FormControlLabel
                value="specimen"
                control={<Radio />}
                label="Specimen"
              />
              <FormControlLabel
                value="finish"
                control={<Radio />}
                label="Finish"
              />
            </RadioGroup>
          </FormControl>
        </Stack>
        <Stack direction={"row"} gap={2}>
          {/* <AutoCompleteGems /> */}

          <TextField
            id="title"
            name="title"
            label="Title"
            fullWidth
            value={formData.title}
            onChange={handleInputChange}
          />
          <TextField
            id="name"
            name="name"
            label="Name"
            fullWidth
            value={formData.name}
            onChange={handleInputChange}
          />
        </Stack>
        <TextField
          id="description"
          name="description"
          label="Description"
          fullWidth
          value={formData.description}
          onChange={handleInputChange}
        />
        <TextField
          id="operations"
          name="operations"
          label="operations"
          fullWidth
          value={formData.operations}
          onChange={handleInputChange}
        />

        <Typography variant="h6" color="primary">
          Dimensions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              id="height"
              name="height"
              label="Height"
              variant="outlined"
              value={formData.height}
              onChange={handleInputChange}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              id="width"
              name="width"
              label="Width"
              variant="outlined"
              value={formData.width}
              onChange={handleInputChange}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              id="length"
              name="length"
              label="Length"
              variant="outlined"
              value={formData.length}
              onChange={handleInputChange}
            />
          </Grid>
        </Grid>
        <Typography variant="h6" color="primary">
          Color and shape
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="color"
              name="color"
              label="Color"
              variant="outlined"
              fullWidth
              value={formData.color}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="type"
              name="type"
              label="Type"
              variant="outlined"
              fullWidth
              value={formData.type}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="shape"
              name="shape"
              label="Shape"
              variant="outlined"
              fullWidth
              value={formData.shape}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="weight"
              name="weight"
              label="weight"
              variant="outlined"
              fullWidth
              value={formData.weight}
              onChange={handleInputChange}
            />
          </Grid>
        </Grid>
        <Typography variant="h6" color="primary">
          Stone Info
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="carat"
              name="carat"
              label="Carat"
              variant="outlined"
              fullWidth
              value={formData.carat}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="origin"
              name="origin"
              label="Origin"
              variant="outlined"
              fullWidth
              value={formData.origin}
              onChange={handleInputChange}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="city"
              name="city"
              label="City"
              variant="outlined"
              fullWidth
              value={formData.city}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="country"
              name="country"
              label="Country"
              variant="outlined"
              fullWidth
              value={formData.country}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="address"
              name="address"
              label="Address"
              variant="outlined"
              fullWidth
              value={formData.address}
              onChange={handleInputChange}
            />
          </Grid>
        </Grid>
        <Typography variant="h6" color="primary">
          Price or Bid
        </Typography>
        <TextField
          id="outlined-select-currency"
          select
          label="Select"
          value={selectedOption}
          onChange={handleSelectChange}
          helperText="Please select Price or Bid"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <Grid container>
          {/* <Stack direction={"row"} justifyContent={"space-between"} gap={2}> */}
          {selectedOption === "price" ? (
            <>
              <TextField
                fullWidth
                id="price"
                name="price"
                label="Price"
                value={formData.price}
                onChange={handleInputChange}
              />
              <Stack gap={1}>
                <Stack direction={"row"} alignItems={"center"}>
                  <Checkbox
                    checked={formData.makeOffers}
                    onChange={(event) =>
                      setFormData((prevFormData) => ({
                        ...prevFormData,
                        makeOffers: event.target.checked,
                      }))
                    }
                  />
                  <Typography variant="body2" color="initial">
                    Enable Make offers?
                  </Typography>
                </Stack>
                <Stack direction={"row"} alignItems={"center"}>
                  <Checkbox
                    checked={formData.priceOpenToPublic}
                    onChange={(event) =>
                      setFormData((prevFormData) => ({
                        ...prevFormData,
                        priceOpenToPublic: event.target.checked,
                      }))
                    }
                  />
                  <Typography variant="body2" color="initial">
                    Price open to public?
                  </Typography>
                </Stack>
              </Stack>
            </>
          ) : (
            <>
              <Stack direction={"row"} justifyContent={"space-between"} gap={2}>
                <TextField
                  fullWidth
                  id="startingBid"
                  name="startingBid"
                  label="Starting Bid"
                  value={formData.startingBid}
                  onChange={handleInputChange}
                />
                <DatePicker />
                <DatePicker />
              </Stack>
            </>
          )}
        </Grid>
        <Box display={"flex"} justifyContent={"flex-end"}>
          <Button variant="contained" color="primary" onClick={handleNext}>
            Next
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default ProductDetailsMain;
