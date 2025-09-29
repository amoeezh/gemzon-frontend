import React, { useEffect, useState } from "react";
import { Box, Grid, Stack, Typography } from "@mui/material";
import OrderSummaryProducts from "./OrderSummaryProducts";

const OrderSummary = () => {
  const [Data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8081/get-cart",
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbGVlbXFxcUBnbWFpbC5jb20iLCJpYXQiOjE3MDUzMTMwNDYsImV4cCI6MTcwNjE3NzA0NiwiZmlyc3ROYW1lIjoiQWxlZW0iLCJsYXN0TmFtZSI6IkFiYmFzaSIsInBhc3N3b3JkIjoiYWJjZCIsImlkIjoxfQ.GVbfVPZrk9ve_7KFFX9RBN0VZgUMUYMRPCn_8ew8Y5A",
            },
          }
        );
        console.log("Data from the server:", response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Box
        border={1}
        padding={5}
        borderRadius={3}
        boxShadow={2}
        borderColor={"lightgray"}
        maxWidth={2100}
        m={5}
      >
        <Stack gap={2} display={"flex"}>
          <Typography variant="h5" color="primary" textAlign={"center"} mb={5}>
            Order summary
          </Typography>
          {Array.isArray(Data) &&
            Data.map((item, index) => (
              <OrderSummaryProducts
                key={item?.id}
                id={item?.id || 1}
                title={item?.title || "Default Title"}
                price={item?.price || "$709"}
                color={item?.color || "red"}
                country={item?.country || "Bangladesh"}
              />
            ))}
          {/* <OrderSummaryProducts />
          <OrderSummaryProducts />
          <OrderSummaryProducts />
          <OrderSummaryProducts /> */}
        </Stack>
      </Box>
    </>
  );
};

export default OrderSummary;
