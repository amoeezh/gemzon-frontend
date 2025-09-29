import { Box, Grid, Stack, Typography } from "@mui/material";
import GemImage from "../../src/assets/Gems/img1.jpg";
const OrderSummaryProducts = ({ key, id, title, price, color, country }) => {
  return (
    <>
      <Box
        border={1}
        padding={3}
        borderRadius={3}
        boxShadow={2}
        borderColor={"lightgray"}
        display={"flex"}
      >
        <Grid container gap={2} alignItems={"center"}>
          <Grid item>
            <img
              src={GemImage}
              alt="Gem img here"
              height="100px"
              width="100px"
              style={{
                borderRadius: "20px",
                objectFit: "cover",
              }}
            />
          </Grid>
          <Grid item justifyContent={"center"} display={"flex"}>
            <Stack gap={1}>
              <Typography variant="h6" color="primary" fontWeight={"bold"}>
                {title}
              </Typography>
              <Typography variant="body1" color="initial">
                Color: {color}
              </Typography>
              <Typography variant="body1" color="initial">
                Country: {country}
              </Typography>

              <Typography variant="body1" color="initial">
                {price}
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default OrderSummaryProducts;
