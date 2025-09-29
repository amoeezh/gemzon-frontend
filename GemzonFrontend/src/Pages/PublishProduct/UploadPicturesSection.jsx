import {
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
import Axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const UploadPicturesSection = () => {
  const navigate = useNavigate();
  const formData = new FormData();
  const [fileList, setFileList] = React.useState([]);

  // const onFileChange = (files) => {
  //   // Update local state with the new file list
  //   console.log("hi", files);
  //   setFileList(files);

  //   formData.append("files[]", files[0]); // Assuming you're uploading only one file
  //   for (let i = 1; i < files.length; i++) {
  //     formData.append(`files[]`, files[i]);
  //   }
  // };

  const onFileChange = (filesList) => {
    // Update local state with the new file list
    console.log("hi", filesList);
    setFileList(filesList);

    // Append files with the correct key
    for (let i = 0; i < filesList.length; i++) {
      formData.append("File", filesList[i]);
    }
  };
  const [Error, setError]=useState(true);
  const handleNextTemp = () => {
    setError(false);
    //
    navigate("/PageCertificateUpload");
    console.log("clicked Next");
    Axios.post("http://localhost:8081/file", fileList, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((response) => {
        // Handle the server response
        console.log("Upload successful!", response.data);
        navigate("/PageCertificateUpload");
      })
      .catch((error) => {
        // Handle errors
        console.error("Upload failed!", error);
      });
  };
  // const handleNextTemp = (e) => {
  //   console.log("PageCertificateUpload");
  //   navigate("/PageCertificateUpload");
  // };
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
            Upload your basic information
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
                  value="self"
                  control={<Radio />}
                  label="Self"
                />
                <FormControlLabel
                  value="photographer"
                  control={<Radio />}
                  label="Photographer"
                />
              </RadioGroup>
            </FormControl>
          </Stack>
          <Typography variant="h6" color="initial" letterSpacing={1}>
            How to upload pictures through your phone?
          </Typography>
          <Box justifyContent={"center"} display={"flex"}>
            <video
              controls
              src="https://www.youtube.com/watch?v=kiO4xqrqzmM&ab_channel=Stuller%2CInc."
              alt="video here"
              height="500px"
              width="1000px"
            ></video>
          </Box>

          {/*           
          <Box
            display={"flex"}
            justifyContent={"center"}
            m={10}
            bgcolor={"#F1F1F5"}
            border={1}
            borderColor={"lightgray"}
          >
            <div style={{ padding: 50 }}>
              <DropFileInput
                onFileChange={(filesList) => onFileChange(filesList)}
              />
            </div>
          </Box> */}

          <Stack direction={"row"} justifyContent={"space-between"}>
            <Stack direction={"row"} alignItems={"center"}>
              <Checkbox />
              <Typography variant="body2" color="initial">
                Blur Photos?
              </Typography>
            </Stack>
            {Error?<>            <Button
              variant="contained"
              color="primary"
              onClick={(e) => {
                handleNextTemp();
              }}
            >
              Next
            </Button></>:<><Button variant="outlined" color="error">
  Error 
</Button></>
             }
          </Stack>
        </Stack>
      </Box>
    </>
  );
};

export default UploadPicturesSection;
