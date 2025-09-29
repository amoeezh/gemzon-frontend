// import React, { useEffect, useState } from "react";
// import {
//   AppBar,
//   Avatar,
//   Box,
//   InputBase,
//   Link,
//   Menu,
//   MenuItem,
//   Toolbar,
//   Typography,
// } from "@mui/material";
// import styled from "@emotion/styled";
// import Diversity1Icon from "@mui/icons-material/Diversity1";
// import Badge from "@mui/material/Badge";
// import { ShoppingCartRounded } from "@mui/icons-material";
// import SelectLanguage from "../components/SelectLanguage";
// import { alpha } from "@mui/material/styles";
// import SearchIcon from "@mui/icons-material/Search";
// import { useNavigate } from "react-router-dom";
// const StyleToolbar = styled(Toolbar)({
//   display: "flex",
//   justifyContent: "space-between",
// });

// const Search = styled("div")(({ theme }) => ({
//   position: "relative",
//   borderRadius: theme.shape.borderRadius,
//   backgroundColor: alpha(theme.palette.common.white, 0.7),
//   "&:hover": {
//     backgroundColor: alpha(theme.palette.common.white, 0.25),
//   },
//   marginRight: theme.spacing(2),
//   marginLeft: 0,
//   width: "100%",
//   [theme.breakpoints.up("sm")]: {
//     marginLeft: theme.spacing(3),
//     width: "auto",
//   },
// }));
// const SearchIconWrapper = styled("div")(({ theme }) => ({
//   padding: theme.spacing(0, 2),
//   height: "100%",
//   position: "absolute",
//   pointerEvents: "none",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// }));
// const StyledInputBase = styled(InputBase)(({ theme }) => ({
//   color: "black",
//   "& .MuiInputBase-input": {
//     padding: theme.spacing(1, 1, 1, 0),
//     // vertical padding + font size from searchIcon
//     paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//     transition: theme.transitions.create("width"),
//     width: "100%",
//     [theme.breakpoints.up("md")]: {
//       width: "20ch",
//     },
//   },
// }));

// const Icons = styled(Box)(({ theme }) => ({
//   display: "none",
//   gap: "20px",
//   alignItems: "center",
//   [theme.breakpoints.up("sm")]: {
//     display: "flex",
//   },
//   "&:hover": {
//     cursor: "pointer",
//   },
// }));
// const UserBox = styled(Box)(({ theme }) => ({
//   display: "flex",
//   gap: "10px",
//   alignItems: "center",
//   [theme.breakpoints.up("sm")]: {
//     display: "none",
//   },
//   "&:hover": {
//     cursor: "pointer",
//   },
// }));
// const Navbar = () => {
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);
//   return (
//     <AppBar position="sticky">
//       <StyleToolbar>
//         <Typography
//           variant="h6"
//           sx={{ display: { xs: "none", sm: "block" } }}
//           letterSpacing={3}
//         >
//           GEMZON
//         </Typography>
//         <Diversity1Icon
//           sx={{ display: { xs: "block", sm: "none" } }}
//         ></Diversity1Icon>
//         <Search>
//           <SearchIconWrapper>
//             <SearchIcon />
//           </SearchIconWrapper>
//           <StyledInputBase
//             placeholder="Search…"
//             inputProps={{ "aria-label": "search" }}
//           />
//         </Search>

//         <Icons>
//           <Badge badgeContent={4} color="error">
//             <SelectLanguage></SelectLanguage>
//           </Badge>

//           <Badge badgeContent={4} color="error">
//             <ShoppingCartRounded
//               color="white"
//               onClick={useEffect(() => {
//                 navigate("/cart");
//               }, [])}
//             />
//           </Badge>

//           <Avatar
//             sx={{ width: 30, height: 30 }}
//             src="https://img.freepik.com/free-photo/fashion-boy-with-yellow-jacket-blue-pants_71767-96.jpg?w=740&t=st=1701607096~exp=1701607696~hmac=6e5e7c184e074d3247a4bc55948ac0d9663a55be2c357cf35445e21076029310"
//             onClick={(e) => setOpen(true)}
//           />
//         </Icons>
//         <UserBox>
//           <Avatar
//             sx={{ width: 30, height: 30 }}
//             src="https://img.freepik.com/free-photo/fashion-boy-with-yellow-jacket-blue-pants_71767-96.jpg?w=740&t=st=1701607096~exp=1701607696~hmac=6e5e7c184e074d3247a4bc55948ac0d9663a55be2c357cf35445e21076029310"
//             onClick={(e) => setOpen(true)}
//           />
//           <Typography>UserName</Typography>
//         </UserBox>
//       </StyleToolbar>
//       <Menu
//         id="demo-positioned-menu"
//         aria-labelledby="demo-positioned-button"
//         open={open}
//         onClose={(e) => setOpen(false)}
//         anchorOrigin={{
//           vertical: "top",
//           horizontal: "right",
//         }}
//         transformOrigin={{
//           vertical: "top",
//           horizontal: "right",
//         }}
//       >
//         <MenuItem>Profile</MenuItem>
//         <MenuItem>My account</MenuItem>
//         <MenuItem>Logout</MenuItem>
//       </Menu>
//     </AppBar>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  InputBase,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import styled from "@emotion/styled";
import Diversity1Icon from "@mui/icons-material/Diversity1";
import Badge from "@mui/material/Badge";
import { ShoppingCartRounded } from "@mui/icons-material";
import { alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import SelectLanguage from "../components/SelectLanguage";

const StyleToolbar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
});

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.7),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "black",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const Icons = styled(Box)(({ theme }) => ({
  display: "none",
  gap: "20px",
  alignItems: "center",
  [theme.breakpoints.up("sm")]: {
    display: "flex",
  },
  "&:hover": {
    cursor: "pointer",
  },
}));

const UserBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "10px",
  alignItems: "center",
  [theme.breakpoints.up("sm")]: {
    display: "none",
  },
  "&:hover": {
    cursor: "pointer",
  },
}));

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleCartClick = () => {
    navigate("/cart");
  };

  return (
    <AppBar position="sticky">
      <StyleToolbar>
        <Typography
          variant="h6"
          sx={{ display: { xs: "none", sm: "block" } }}
          letterSpacing={3}
        >
          GEMZON
        </Typography>
        <Diversity1Icon
          sx={{ display: { xs: "block", sm: "none" } }}
        ></Diversity1Icon>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search…"
            inputProps={{ "aria-label": "search" }}
          />
        </Search>

        <Icons>
          <Badge badgeContent={4} color="error">
            <SelectLanguage />
          </Badge>

          <Badge badgeContent={4} color="error">
            <ShoppingCartRounded color="white" onClick={handleCartClick} />
          </Badge>

          <Avatar
            sx={{ width: 30, height: 30 }}
            src="https://img.freepik.com/free-photo/fashion-boy-with-yellow-jacket-blue-pants_71767-96.jpg?w=740&t=st=1701607096~exp=1701607696~hmac=6e5e7c184e074d3247a4bc55948ac0d9663a55be2c357cf35445e21076029310"
            onClick={(e) => setOpen(true)}
          />
        </Icons>
        <UserBox>
          <Avatar
            sx={{ width: 30, height: 30 }}
            src="https://img.freepik.com/free-photo/fashion-boy-with-yellow-jacket-blue-pants_71767-96.jpg?w=740&t=st=1701607096~exp=1701607696~hmac=6e5e7c184e074d3247a4bc55948ac0d9663a55be2c357cf35445e21076029310"
            onClick={(e) => setOpen(true)}
          />
          <Typography>UserName</Typography>
        </UserBox>
      </StyleToolbar>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        open={open}
        onClose={(e) => setOpen(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem>Profile</MenuItem>
        <MenuItem>My account</MenuItem>
        <MenuItem>Logout</MenuItem>
      </Menu>
    </AppBar>
  );
};

export default Navbar;
