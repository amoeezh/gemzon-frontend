import { Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import SideBar from "../components/SideBar";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import GemImg from "../assets/Gems/img2.jpg";
import Navbar from "../components/NavBar";
import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { getToken } from "../AuthUser";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";

import * as React from "react";
import PropTypes from "prop-types";
import Backdrop from "@mui/material/Backdrop";

import Modal from "@mui/material/Modal";
import { useSpring, animated } from "@react-spring/web";

const ProductDetails = () => {
  const Fade = React.forwardRef(function Fade(props, ref) {
    const {
      children,
      in: open,
      onClick,
      onEnter,
      onExited,
      ownerState,
      ...other
    } = props;
    const style = useSpring({
      from: { opacity: 0 },
      to: { opacity: open ? 1 : 0 },
      onStart: () => {
        if (open && onEnter) {
          onEnter(null, true);
        }
      },
      onRest: () => {
        if (!open && onExited) {
          onExited(null, true);
        }
      },
    });

    return (
      <animated.div ref={ref} style={style} {...other}>
        {React.cloneElement(children, { onClick })}
      </animated.div>
    );
  });

  Fade.propTypes = {
    children: PropTypes.element.isRequired,
    in: PropTypes.bool,
    onClick: PropTypes.any,
    onEnter: PropTypes.func,
    onExited: PropTypes.func,
    ownerState: PropTypes.any,
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 800,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    borderRadius: 3,
  };
  const [open, setOpen] = React.useState(false);
  const [ownershipDetails, setownsershipDetails] = useState({});
  const handleOpen = () => {
    console.log("Hellooo ");
    axios
      .get(`http://localhost:8081/getGemstone/${productId}`)
      .then((response) => {
        setownsershipDetails(response.data.gemstoneDetails);
        console.log("OwnerShip", response.data.gemstoneDetails[0]);
      })
      .catch((error) => {
        console.log("Error getting ownership details", error);
      });
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  const [Data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [stoneImages, setStoneImages] = useState([]);
  console.log("productDetailsMounted");
  const [stone_id, setAddToCart] = useState(1);
  const headerInfo = getToken();

  const location = useLocation(); // Get the location object
  const productId = location.state; // Access the productId from the state

  const handleAddCart = () => {
    // Increment the addToCart state by 1
    console.log("cart");
    console.log(headerInfo);
    // Send a POST request to your API using axios
    //event.preventDefault();
    axios
      .post(`http://localhost:8081/add-to-cart/${productId}`)
      .then((response) => {
        console.log(response.data);
        navigate("/SellerUploadImages");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching data...");
        const response = await fetch(
          `http://localhost:8081/get/${productId}`
        );
        console.log("Response:", response);

        const data = await response.json();
        console.log("Stone Data", data);

        if (response.ok) {
          setData(data);
        } else {
          console.error(`Failed to fetch data. Status: ${response.status}`);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    const fetchImages = async () => {
      try {
        const response = await fetch(
          `http://localhost:8081/files/${productId}`
        );
        const data = await response.json();

        if (response.ok) {
          setStoneImages(data);
          console.log("Stone h", data);
        } else {
          console.error(`Failed to fetch images. Status: ${response.status}`);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching images:", error);
        setLoading(false);
      }
    };

    fetchData();
    fetchImages();
  }, []); // Empty dependency array ensures this effect runs only once after component mount
  const [modalOpen, setModalOpen] = useState(false);
  const handleBlockchainDetails = () => {
    console.log("Entered handle block chain");
    axios
      .get(`http://localhost:8081/getGemstone/${productId}`)
      .then((response) => {
        console.log("OwnerShip", response);
      })
      .catch((error) => {
        console.log("Error getting ownership details", error);
      });
    //handleOpen();
  };
  useEffect(() => {
    console.log("Testing useEffect...");
    // Additional side effects or cleanup can go here if needed
  }, [Data]); // Adjust dependencies as needed

  const StyledButton = {
    bgcolor: "#CCCCCC",
    borderRadius: "13px",
    color: "black",
    "&:hover": { backgroundColor: "grey" },
    marginTop: 2, // Adjust the margin as needed
  };

  return (
    <>
      <Box display={"flex"}>
        <Box display={"flex"}>
          <SideBar></SideBar>
        </Box>
        <Grid container>
          <Grid item width={"100%"}>
            <Navbar />
          </Grid>
          <Grid item width={"100%"}>
            <Box display={"block"} mr={10}>
              {/* Navbar */}
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                width={"100%"}
                m={5}
                mt={2}
              >
                <Box>
                  <Stack>
                    <Button
                      variant="text"
                      startIcon={<ReplyRoundedIcon />}
                      sx={{ display: "flex", justifyContent: "flex-start" }}
                      color="secondary"
                    >
                      Back
                    </Button>
                    <Stack direction={"row"} gap={1}>
                      <Typography variant="body1" color="initial">
                        Products /
                      </Typography>
                      <Typography variant="body1" color="initial">
                        Finished /
                      </Typography>
                      <Typography variant="body1" color="initial">
                        Red
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
                <Box mt={3}>
                  <Stack direction={"row"} gap={2} alignItems={"center"}>
                    {/* Additional components */}
                    <></>
                  </Stack>
                </Box>
              </Box>
              <Grid container m={5}>
                <Grid item>
                  <Stack>
                    <>
                      <Box display={"flex"}>
                        <Box>
                          <>
                            <Grid container display={"flex"}>
                              <Grid item display={"flex"} gap={5}>
                                <Stack gap={2}>
                                  <img
                                    src={`data:image/png;base64,${stoneImages[0]?.imageData}`}
                                    alt="Image here"
                                    width={"100px"}
                                    height={"100px"}
                                    style={{
                                      borderRadius: "20px",
                                      objectFit: "cover",
                                    }}
                                  />
                                  <img
                                    src={`data:image/png;base64,${stoneImages[1]?.imageData}`}
                                    alt="Image here"
                                    width={"100px"}
                                    height={"100px"}
                                    style={{
                                      borderRadius: "20px",
                                      objectFit: "cover",
                                    }}
                                  />
                                  <img
                                    src={`data:image/png;base64,${stoneImages[2]?.imageData}`}
                                    alt="Image here"
                                    width={"100px"}
                                    height={"100px"}
                                    style={{
                                      borderRadius: "20px",
                                      objectFit: "cover",
                                    }}
                                  />
                                  <img
                                    src={`data:image/png;base64,${stoneImages[3]?.imageData}`}
                                    alt="Image here"
                                    width={"100px"}
                                    height={"100px"}
                                    style={{
                                      borderRadius: "20px",
                                      objectFit: "cover",
                                    }}
                                  />
                                </Stack>
                                <Grid item>
                                  <img
                                    src={`data:image/png;base64,${stoneImages[0]?.imageData}`}
                                    alt="Image here"
                                    style={{
                                      width: "600px",
                                      height: "600px",
                                      objectFit: "cover",
                                      borderRadius: "20px",
                                    }}
                                  />
                                </Grid>
                              </Grid>
                            </Grid>
                          </>
                        </Box>
                        <Grid item ml={5}>
                          <Box>
                            <Stack gap={1}>
                              {Data[0]?.title ? (
                                <>
                                  <Typography
                                    variant="h4"
                                    color="initial"
                                    fontWeight={"bold"}
                                    letterSpacing={2}
                                  >
                                    {Data[0]?.title}
                                  </Typography>
                                </>
                              ) : (
                                <>
                                  <Typography
                                    variant="h4"
                                    color="initial"
                                    fontWeight={"bold"}
                                    letterSpacing={2}
                                  >
                                    Diamond
                                  </Typography>
                                </>
                              )}

                              {Data[0]?.description ? (
                                <>
                                  <Typography
                                    variant="body1"
                                    color="initial"
                                    mt={2}
                                  >
                                    {Data[0].description}
                                  </Typography>
                                </>
                              ) : (
                                <>
                                  <Typography
                                    variant="body1"
                                    color="initial"
                                    mt={2}
                                  >
                                    {/* {Data[0].description} */}
                                    This diamond is very precious, found in
                                    heart of Pakistan skardu. This has been
                                    cutted with another diamond and it's peice
                                    of art. This diamond is very precious, found
                                    in heart of Pakistan skardu. This has been
                                    cutted with another diamond and it's peice
                                    of art. This diamond is very precious, found
                                    in heart of Pakistan skardu.
                                  </Typography>
                                </>
                              )}
                              {Data[0]?.shape ? (
                                <>
                                  <Typography
                                    variant="body1"
                                    color="initial"
                                    mt={2}
                                  >
                                    Shape: {Data[0]?.shape}
                                  </Typography>
                                </>
                              ) : (
                                <>
                                  <Typography
                                    variant="body1"
                                    color="initial"
                                    mt={2}
                                  >
                                    Shape: Oval
                                  </Typography>
                                </>
                              )}
                              <Typography variant="body1" color="initial">
                                {Data[0]?.height
                                  ? // If height exists in Data[0], display it
                                    `Height: ${Data[0].height}`
                                  : // If height is not available in Data[0], display a default value
                                    "Height: 3cm"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                {Data[0]?.width
                                  ? // If width exists in Data[0], display it
                                    `Width: ${Data[0].width}`
                                  : // If width is not available in Data[0], display a default value
                                    "Width: 3cm"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                {Data[0]?.length
                                  ? // If length exists in Data[0], display it
                                    `Length: ${Data[0].length}`
                                  : // If length is not available in Data[0], display a default value
                                    "Length: 3cm"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                {Data[0]?.origin
                                  ? // If origin exists in Data[0], display it
                                    `Origin: ${Data[0].origin}`
                                  : // If origin is not available in Data[0], display a default value
                                    "Origin: Pakistan"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                {Data[0]?.type
                                  ? // If type exists in Data[0], display it
                                    `Type: ${Data[0].type}`
                                  : // If type is not available in Data[0], display a default value
                                    "Type: Finished"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                {Data[0]?.price !== undefined
                                  ? // If price exists in Data[0], display it
                                    `$${Data[0].price}`
                                  : // If price is not available in Data[0], display a default value
                                    "$599.9"}
                              </Typography>

                              <Typography variant="body1" color="initial">
                                Certificate
                              </Typography>
                              <Grid container gap={2} alignItems={"center"}>
                                <Grid item>
                                  <div>
                                    <Button
                                      onClick={handleOpen}
                                      color="secondary"
                                      size="large"
                                      variant="contained"
                                    >
                                      Check Blockchain Details
                                    </Button>
                                    <Modal
                                      aria-labelledby="spring-modal-title"
                                      aria-describedby="spring-modal-description"
                                      open={open}
                                      onClose={handleClose}
                                      closeAfterTransition
                                      slots={{ backdrop: Backdrop }}
                                      slotProps={{
                                        backdrop: {
                                          TransitionComponent: Fade,
                                        },
                                      }}
                                    >
                                      <Fade in={open}>
                                        <Box sx={style} textAlign={"center"}>
                                          <Typography
                                            id="spring-modal-title"
                                            variant="h6"
                                            component="h2"
                                          >
                                            Previous Owner's address
                                          </Typography>
                                          <Stack
                                            direction={"row"}
                                            m={1}
                                            justifyContent={"center"}
                                          >
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                              fontWeight={"bold"}
                                            >
                                              Address:
                                            </Typography>
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                            >
                                              {ownershipDetails[5]}
                                            </Typography>
                                          </Stack>
                                          <KeyboardDoubleArrowDownIcon fontSize="large"></KeyboardDoubleArrowDownIcon>
                                          <Typography
                                            id="spring-modal-title"
                                            variant="h6"
                                            component="h2"
                                          >
                                            Current Owner's address
                                          </Typography>
                                          <Stack
                                            direction={"row"}
                                            m={1}
                                            justifyContent={"center"}
                                          >
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                              fontWeight={"bold"}
                                            >
                                              Address:
                                            </Typography>
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                            >
                                              {ownershipDetails[0]}
                                            </Typography>
                                          </Stack>
                                          <Stack
                                            direction={"row"}
                                            m={1}
                                            justifyContent={"center"}
                                          >
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                              fontWeight={"bold"}
                                            >
                                              Name:
                                            </Typography>
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                            >
                                              {ownershipDetails[1]}
                                            </Typography>
                                          </Stack>
                                          <Stack
                                            justifyContent={"center"}
                                            direction={"row"}
                                            m={1}
                                          >
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                              fontWeight={"bold"}
                                            >
                                              Carat:
                                            </Typography>
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                            >
                                              {ownershipDetails[2]}
                                            </Typography>
                                          </Stack>
                                          <Stack
                                            justifyContent={"center"}
                                            direction={"row"}
                                            m={1}
                                          >
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                              fontWeight={"bold"}
                                            >
                                              Origin:
                                            </Typography>
                                            <Typography
                                              id="spring-modal-description"
                                              sx={{ mt: 2 }}
                                            >
                                              {ownershipDetails[4]}
                                            </Typography>
                                          </Stack>
                                        </Box>
                                      </Fade>
                                    </Modal>
                                  </div>

                                  {/* Render your modal conditionally based on modalOpen state */}
                                </Grid>
                                <Grid item>
                                  <Button
                                    color="secondary"
                                    size="large"
                                    variant="contained"
                                    onClick={handleAddCart}
                                  >
                                    Add to cart
                                  </Button>
                                </Grid>
                                <Grid item>
                                  <Button variant="outlined" size="large">
                                    Make offer
                                  </Button>
                                </Grid>
                              </Grid>
                            </Stack>
                          </Box>
                        </Grid>
                      </Box>
                    </>
                  </Stack>
                  <Stack gap={2} mt={5}>
                    <>
                      <Stack>
                        <Typography variant="h4" color="initial">
                          Description
                        </Typography>
                        <Typography
                          variant="h6"
                          color="initial"
                          fontWeight={"light"}
                        >
                          This diamond is very precious, found in heart of
                          Pakistan skardu. This has been cutted with another
                          diamond and it's peice of art. This diamond is very
                          precious, found in heart of Pakistan skardu. This has
                          been cutted with another diamond and it's peice of
                          art. This diamond is very precious, found in heart of
                          Pakistan skardu. This has been cutted with another
                          diamond and it's peice of art. of art. This diamond is
                          very precious, found in heart of Pakistan skardu. This
                          has been cutted with another diamond and it's peice of
                          art. of art. This diamond is very precious, found in
                          heart of Pakistan skardu. This has been cutted with
                          another diamond and it's peice of art. and it's peice
                          of art. of art. This diamond is very precious, found
                          in heart of Pakistan skardu. This has been cutted with
                          another diamond and it's peice of art.
                        </Typography>
                      </Stack>
                    </>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProductDetails;
