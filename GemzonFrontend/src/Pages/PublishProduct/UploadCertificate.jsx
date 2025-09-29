import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import DropFileInput from "../../components/drop-file-input/DropFileInput";
import AutoComplete from "../../components/AutoComplete";
import { useNavigate } from "react-router-dom";
const UploadPicturesSection = () => {
  const onFileChange = (files) => {
    console.log(files);
  };
  const navigate = useNavigate();
  const handleNext = (e) => {
    console.log("Move to PageCertificateUpload");
    navigate("/Dashboard");
  };
  return (
    <>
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
          <Typography variant="h5" color="initial" letterSpacing={2}>
            Upload your Stone certificate
          </Typography>
          <Typography variant="h6" color="initial" letterSpacing={1}>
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
                  value="localLab"
                  control={<Radio />}
                  label="Local Lab"
                />
                <FormControlLabel
                  value="internationalLab"
                  control={<Radio />}
                  label="International Lab"
                />
              </RadioGroup>
            </FormControl>
          </Stack>
          <AutoComplete />
          <Typography variant="h5" color="primary" letterSpacing={1}>
            Certificates
          </Typography>

          <Box
            display={"flex"}
            justifyContent={"center"}
            m={10}
            bgcolor={"#F1F1F5"}
            border={1}
            borderColor={"lightgray"}
          >
            <div style={{ padding: 50 }}>
              <DropFileInput onFileChange={(files) => onFileChange(files)} />
            </div>
          </Box>
          <Stack direction={"row"} justifyContent={"space-between"}>
            <Stack direction={"row"} alignItems={"center"}>
              <Checkbox />
              <Typography variant="body2" color="initial">
                Blur Certificates?
              </Typography>
            </Stack>
            <Button
              variant="contained"
              color="primary"
              onClick={(e) => {
                handleNext();
              }}
            >
              Publish !
            </Button>
          </Stack>
        </Stack>
      </Box>
    </>
  );
};

export default UploadPicturesSection;
